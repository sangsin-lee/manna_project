import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { hasHiggsfieldCredentials, HiggsfieldError } from "./higgsfield-video";
import { RecipeVideoScriptError, type RecipeVideoScript } from "./recipe-video-script";

export const clipSeconds = 8;
export type ClipFormat = "landscape" | "portrait";

type Preparation = RecipeVideoScript & {
  kind: "prepared";
  requestId: string;
  recipeSlug: string;
  format: ClipFormat;
};
type Submitted = { kind: "submitted"; providerId: string };
type Ticket = (Preparation | Submitted) & { expires: number };

export class StudioError extends Error {
  constructor(public readonly status: number, message: string) { super(message); }
}

function studioPassword() {
  const value = process.env.VIDEO_STUDIO_PASSWORD;
  return value && value.length >= 16 && value.length <= 256 ? value : undefined;
}

export function setupStatus() {
  const missing: string[] = [];
  if (!/^sk-[\w-]{20,}$/.test(process.env.OPENAI_API_KEY?.trim() || "")) missing.push("OPENAI_API_KEY");
  if (!hasHiggsfieldCredentials()) missing.push("HIGGSFIELD_API_KEY");
  if (!studioPassword()) missing.push("VIDEO_STUDIO_PASSWORD");
  return { ready: missing.length === 0, missing };
}

export function authenticate(request: Request) {
  if (request.method === "POST" && request.headers.get("origin") !== new URL(request.url).origin) {
    throw new StudioError(403, "만나의 식탁 제작실에서 다시 시도해 주세요.");
  }
  const password = studioPassword();
  if (!password) throw new StudioError(503, "운영자가 제작실 비밀번호를 설정해야 합니다.");
  const supplied = request.headers.get("x-studio-password") || "";
  const hash = (value: string) => createHash("sha256").update(value).digest();
  if (supplied.length > 256 || !timingSafeEqual(hash(password), hash(supplied))) {
    throw new StudioError(401, "제작실 비밀번호를 확인해 주세요.");
  }
  return password;
}

function sign(payload: string, password: string) {
  return createHmac("sha256", password).update("manna:recipe-video:v1:").update(payload).digest("base64url");
}

export function issueTicket(data: Preparation | Submitted, password: string) {
  const ttl = data.kind === "prepared" ? 60 * 60_000 : 7 * 24 * 60 * 60_000;
  const payload = Buffer.from(JSON.stringify({ ...data, expires: Date.now() + ttl })).toString("base64url");
  return payload + "." + sign(payload, password);
}

export function readTicket<K extends Ticket["kind"]>(token: unknown, kind: K, password: string) {
  if (typeof token !== "string" || token.length > 10_000) throw new StudioError(400, "저장된 작업 번호를 확인해 주세요.");
  const [payload, signature, extra] = token.split(".");
  const expected = sign(payload, password);
  if (extra !== undefined || !signature || !/^[\w-]{43}$/.test(signature) ||
      !timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) {
    throw new StudioError(400, "저장된 작업 번호를 확인할 수 없습니다.");
  }
  const data: Ticket = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  if (data.kind !== kind) throw new StudioError(400, "다른 단계의 작업 번호입니다.");
  if (data.expires < Date.now()) throw new StudioError(410, "작업 확인 기간이 끝났습니다. 새 영상으로 다시 시작해 주세요.");
  return data as Extract<Ticket, { kind: K }>;
}

export async function readCreationRequest(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new StudioError(415, "JSON 형식으로 요청해 주세요.");
  }
  const reader = request.body?.getReader();
  if (!reader) throw new StudioError(400, "레시피를 선택해 주세요.");
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 12_288) {
      await reader.cancel();
      throw new StudioError(413, "요청이 너무 큽니다.");
    }
    chunks.push(value);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (data && typeof data === "object" && !Array.isArray(data)) return data as Record<string, unknown>;
  } catch { /* Invalid JSON. */ }
  throw new StudioError(400, "레시피 요청을 확인해 주세요.");
}

export function reply(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export function failure(error: unknown) {
  if (error instanceof HiggsfieldError) {
    // Provider authentication and quota errors are distinct from a bad studio password.
    return reply({ error: error.message }, error.status === 429 ? 429 : error.status === 503 ? 503 : 502);
  }
  if (error instanceof StudioError || error instanceof RecipeVideoScriptError) {
    return reply({ error: error.message }, error.status);
  }
  return reply({ error: "영상 요청을 처리하지 못했습니다. 잠시 뒤 다시 확인해 주세요." }, 500);
}
