import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Exercise the actual route handlers and adapters with the same TS loader as check:video.
// Next resolves @/ imports and the server-only marker when it builds the application.
const load = createRequire(import.meta.url);
load.extensions[".ts"] = (module, filename) => {
  const localRequire = module.require.bind(module);
  module.require = (id) => {
    if (id === "server-only") return {};
    if (id.startsWith("@/")) return localRequire(fileURLToPath(new URL("../" + id.slice(2), import.meta.url)));
    return localRequire(id);
  };
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  module._compile(compiled.outputText, filename);
};

const origin = "https://studio.example";
const path = origin + "/api/video/create";
const password = "mock-studio-password-for-tests";
const openaiKey = "sk-proj-mock-recipe-test-credential";
const higgsfieldKey = "mock-key:mock-secret";
const narration = "다시마물에서 따뜻한 두부를 한 점 건집니다.";
const videoPrompt = "Close up on a spoon lifting a square of warm Kyoto tofu from clear kombu broth.";
const videoUrl = "https://media.example.com/test.mp4";
const providerId = "mock-video-job";
const openaiCalls = [];
const videoCalls = [];
let polls = 0;
let providerStatus = "in_progress";
let scriptMode = "success";

function post(body, headers = {}) {
  return new Request(path, {
    method: "POST",
    headers: { origin, "content-type": "application/json", "x-studio-password": password, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function poll(jobId, suppliedPassword = password) {
  return new Request(path + "/status?jobId=" + encodeURIComponent(jobId), {
    headers: { origin, "x-studio-password": suppliedPassword },
  });
}

// Any unrecognised outbound request fails the check and never reaches the network.
globalThis.fetch = async (url, init) => {
  const endpoint = String(url);
  const headers = new Headers(init?.headers);
  if (endpoint === "https://api.openai.com/v1/responses" && init.method === "POST") {
    assert.equal(headers.get("authorization"), "Bearer " + openaiKey);
    openaiCalls.push(JSON.parse(init.body));
    if (scriptMode === "quota") return Response.json({ error: { message: "private diagnostic" } }, { status: 429 });
    if (scriptMode === "incomplete") return Response.json({ status: "incomplete", output: [] });
    return Response.json({ status: "completed", output: [{ type: "message", content: [{
      type: "output_text", text: JSON.stringify({ narration, videoPrompt }),
    }] }] });
  }
  if (endpoint === "https://api.higgsfield.ai/kling-video/v3.0/std/text-to-video" && init.method === "POST") {
    assert.equal(headers.get("authorization"), "Key " + higgsfieldKey);
    videoCalls.push({ body: JSON.parse(init.body), key: headers.get("idempotency-key") });
    return Response.json({ request_id: providerId, status: "queued" });
  }
  if (endpoint === `https://api.higgsfield.ai/requests/${providerId}/status` && init.method === "GET") {
    assert.equal(headers.get("authorization"), "Key " + higgsfieldKey);
    polls++;
    return Response.json({ request_id: providerId, status: providerStatus, video: { url: videoUrl } });
  }
  assert.fail("Unexpected outgoing request: " + endpoint);
};

// This script runs in its own process; ignore all ambient provider credentials.
for (const name of ["OPENAI_API_KEY", "OPENAI_RECIPE_SCRIPT_MODEL", "HIGGSFIELD_API_KEY", "HF_CREDENTIALS",
  "HF_KEY", "HF_API_KEY", "HF_API_KEY_ID", "HF_API_KEY_SECRET", "HF_API_SECRET", "VIDEO_STUDIO_PASSWORD"]) {
  delete process.env[name];
}
const create = load("../app/api/video/create/route.ts");
const status = load("../app/api/video/create/status/route.ts");
const request = { recipeSlug: "kyoto-inspired-yudofu", format: "portrait", requestId: randomUUID() };
const setup = await create.GET();
assert.equal((await setup.json()).ready, false);
assert.equal((await create.POST(post(request))).status, 503);
Object.assign(process.env, { OPENAI_API_KEY: openaiKey, HIGGSFIELD_API_KEY: higgsfieldKey, VIDEO_STUDIO_PASSWORD: password });
assert.equal((await (await create.GET()).json()).ready, true);
assert.equal((await create.POST(post(request, { origin: "https://elsewhere.example" }))).status, 403);
assert.equal((await create.POST(post(request, { "x-studio-password": "incorrect" }))).status, 401);
assert.equal((await create.POST(post("x".repeat(100_000)))).status, 413);
assert.equal(openaiCalls.length + videoCalls.length, 0);

const prepared = await create.POST(post(request));
assert.equal(prepared.status, 200);
const preparation = await prepared.json();
assert.ok(preparation.preparationToken);
assert.equal(preparation.script, narration);
assert.equal(openaiCalls.length, 1);
assert.match(openaiCalls[0].input, /유도후/);
assert.equal(openaiCalls[0].text.format.strict, true);
assert.equal(openaiCalls[0].store, false);
assert.equal(videoCalls.length, 0, "Preparing a script must not start video generation");

const body = { ...request, preparationToken: preparation.preparationToken };
const invalidTicket = await create.POST(post({ ...body, preparationToken: "tampered." + body.preparationToken }));
assert.ok(invalidTicket.status >= 400 && invalidTicket.status < 500);
const wrongRecipe = await create.POST(post({ ...body, recipeSlug: "nagoya-inspired-miso-katsu" }));
assert.ok(wrongRecipe.status >= 400 && wrongRecipe.status < 500);
assert.equal(videoCalls.length, 0, "Malformed or mismatched tickets must not reach the provider");
const submit = await create.POST(post(body));
assert.ok(submit.ok, "Expected a successful video submission, got " + submit.status);
const submitted = await submit.json();
assert.equal(submitted.script, narration);
assert.ok(submitted.jobId);
assert.equal(openaiCalls.length, 1, "Submission must reuse the prepared script");
assert.equal(videoCalls.length, 1);
assert.equal(videoCalls[0].body.sound, "on");
assert.equal(videoCalls[0].body.aspect_ratio, "9:16");
assert.ok(videoCalls[0].body.prompt.includes(narration));
assert.ok(videoCalls[0].body.prompt.includes(videoPrompt));
assert.ok(videoCalls[0].key, "A retry must carry a provider idempotency key");
const retry = await create.POST(post(body));
assert.ok(retry.ok);
assert.equal(openaiCalls.length, 1, "Retrying a video ticket must not regenerate its narration");
assert.equal(new Set(videoCalls.map(call => call.key)).size, 1, "Replayed tickets must reuse the same provider job");

assert.equal((await status.GET(poll(submitted.jobId, "incorrect"))).status, 401);
const badJob = await status.GET(poll("tampered." + submitted.jobId));
assert.ok(badJob.status >= 400 && badJob.status < 500);
assert.equal(polls, 0);
const running = await status.GET(poll(submitted.jobId));
assert.equal((await running.json()).status, "running");
providerStatus = "completed";
const completed = await status.GET(poll(submitted.jobId));
const result = await completed.json();
assert.equal(result.status, "completed");
assert.equal(result.videoUrl, videoUrl);
assert.equal(polls, 2);
scriptMode = "quota";
const countBeforeFailure = videoCalls.length;
const denied = await create.POST(post({ ...request, requestId: randomUUID() }));
assert.equal(denied.status, 429);
assert.equal((await denied.text()).includes("private diagnostic"), false);
scriptMode = "incomplete";
assert.equal((await create.POST(post({ ...request, requestId: randomUUID() }))).status, 502);
assert.equal(videoCalls.length, countBeforeFailure, "A missing or incomplete script must never start rendering");
console.log("PASS: video preparation, signed requests, provider auth, Korean voice direction, native audio, rendering and status; mocked providers only.");
