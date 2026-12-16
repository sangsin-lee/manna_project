import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// Exercise the studio's own TS/TSX helpers and render the Shorts page offline.
const load = createRequire(import.meta.url);
const media = {};
load.extensions[".ts"] = load.extensions[".tsx"] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  });
  const local = createRequire(filename);
  module.require = (id) => {
    if (id.endsWith(".module.css")) return { default: {} };
    if (id === "mediabunny") return media;
    return id.startsWith("@/") ? load("../" + id.slice(2)) : local(id);
  };
  module._compile(outputText, filename);
};
const { recipes, getRecipe } = load("../lib/content.ts");
const { siteConfig } = load("../lib/site.ts");
const { studioRecipe } = load("../lib/shorts-kit.ts");
const { shortDrafts, buildScenes, buildTimeline, timelineDuration, draftFromFrames, VOICE_LEAD } = load("../lib/video-project.ts");
const { recipeCaptions, voiceCaptions, captionAt, captionProblem, voiceCues, playCue } = load("../lib/footage-project.ts");
const feed = load("../lib/youtube-feed.ts");
const { matchRecipe, pinnedVideos, getRecipeChannel } = load("../lib/youtube-recipes.ts");
const { addDays, monthGrid, readPlans, calendarFile } = load("../lib/production-calendar.ts");
const { tableEntries } = load("../lib/atlas.ts");
const { loadOpening, encodeOpening, openingFps } = load("../lib/country-opening.ts");

function entry(id, title, description, short = true) {
  const path = short ? "shorts/" : "watch?v=";
  return '<entry><yt:videoId>' + id + '</yt:videoId><title>' + title + '</title>' +
    '<published>2026-12-15T02:30:00Z</published><link href="https://www.youtube.com/' + path + id + '"/>' +
    '<media:description>' + description + '</media:description></entry>';
}

const compact = (text) => text.replace(/\s/g, "");
function checkFootage(timeline, recipe) {
  for (const seconds of [6, 59.999, 600]) {
    const cues = recipeCaptions(timeline, recipe.title, seconds);
    assert.equal(captionProblem(cues, seconds), "", recipe.slug);
    assert.equal(cues[0].start, 0);
    assert.equal(cues.at(-1).end, seconds);
    assert.equal(captionAt(cues, seconds), "");
    assert.equal(captionAt(cues, cues.at(-1).start), cues.at(-1).text.trim());
    assert.equal(compact(cues.map(c => c.text).join("")), compact(timeline.map(s => s.narration).join("")), recipe.slug);
    assert.equal(captionProblem(voiceCaptions(timeline, .25, seconds), seconds), "", recipe.slug);
  }
}

for (const recipe of recipes) {
  const studio = studioRecipe(recipe);
  checkFootage(buildTimeline(buildScenes(draftFromFrames(studio.frames, false))), recipe);
  assert.notEqual(studio.shorts.tip.script, studio.shorts.story.script);
  for (const angle of ["tip", "story"]) {
    const { title, script, description, hashtags } = studio.shorts[angle];
    assert.ok(title.includes(recipe.title) && title.length <= 100, recipe.slug);
    assert.ok(/[가-힣]/.test(script) && script.length <= 4000, recipe.slug);
    assert.ok(description.includes(recipe.title));
    assert.ok(description.includes(siteConfig.url + "/recipes/" + recipe.slug + "#ingredients"));
    assert.ok(description.includes(siteConfig.url + "/shorts") && description.length <= 4000);
    const tags = hashtags.split(/\s+/);
    assert.ok(tags.includes("#Shorts") && tags.includes("#만나의식탁") && hashtags.length <= 500);
    assert.ok(tags.includes(angle === "tip" ? "#요리팁" : "#음식이야기"));
    assert.equal(new Set(tags).size, tags.length);
    assert.ok(tags.every(tag => /^#[\p{L}\p{N}_]+$/u.test(tag)), recipe.slug);
    const timeline = buildTimeline(buildScenes(shortDrafts(studio, script)));
    assert.ok(timelineDuration(timeline) > 0 && timelineDuration(timeline) <= 60, recipe.slug);
    checkFootage(timeline, recipe);
    // Publishing this description should link back even when the hook is ambiguous.
    const [clip] = feed.parseChannelUploads(entry("demo_123456", title, description));
    assert.equal(clip.linkedRecipe, recipe.slug);
    assert.equal(matchRecipe(clip.title, clip.linkedRecipe), recipe.slug);
  }
}

const cue = { start: 0, end: 2, text: "자막" };
assert.ok(captionProblem([cue, { ...cue, start: 1 }], 2));
assert.ok(captionProblem([cue], 1));
assert.ok(captionProblem([{ ...cue, text: " " }], 2));
const buffer = { duration: 4 };
const scenes = [{ start: 2, clip: { buffer }, captions: [{ ...cue, start: 2 + VOICE_LEAD, end: 6 + VOICE_LEAD }] }];
const [audio] = voiceCues([...scenes, { start: 10 }], .5);
assert.deepEqual(audio, { start: 3, buffer });
assert.deepEqual(voiceCaptions(scenes, .5, 5), [{ text: cue.text, start: 3, end: 5 }]);
// The same audio must resume at the right sample after seeking and across 4 s render windows.
const starts = [];
const node = { context: { createBufferSource: () => ({ connect() {}, start: (...args) => starts.push(args) }) } };
playCue(node, audio, 0, 4);
playCue(node, audio, 4, 8);
playCue(node, audio, 8, 12);
playCue(node, audio, 4, 10, 14);
assert.deepEqual(starts, [[3, 0, 1], [0, 1, 3], [14, 1, 3]]);

assert.equal(addDays("2026-12-31", 1), "2027-01-01");
assert.equal(addDays("2024-03-01", -1), "2024-02-29");
const days = monthGrid("2024-02");
assert.equal(days[0], "2024-01-28");
assert.equal(days.at(-1), "2024-03-02");
assert.equal(days.filter(day => day.startsWith("2024-02")).length, 29);
const plan = {
  id: "one", stage: "촬영", day: "2026-12-31", done: true, recipe: recipes[0].slug,
  title: "따뜻한 식탁 🥘".repeat(12), note: "준비, 촬영; 편집\r\n보관\\완료",
};
assert.deepEqual(readPlans(JSON.stringify([plan])), [plan]);
assert.throws(() => readPlans(JSON.stringify([{ ...plan, day: "2026-02-29" }])));
const ics = calendarFile([plan], new Date("2026-12-01T12:00:00Z"));
assert.ok(ics.endsWith("END:VCALENDAR\r\n") && ics.includes("\r\n "));
assert.ok(ics.split("\r\n").every(line => Buffer.byteLength(line) <= 75));
const unfolded = Buffer.from(ics).toString("utf8").replaceAll("\r\n ", "");
assert.ok(unfolded.includes("DTSTAMP:20261201T120000Z\r\nDTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101"));
assert.ok(unfolded.includes("SUMMARY:[촬영 완료] " + plan.title));
assert.ok(unfolded.includes("DESCRIPTION:준비\\, 촬영\\; 편집\\n보관\\\\완료"));

assert.equal(matchRecipe("새우 팟 타이"), "thai-pad-thai");
assert.equal(matchRecipe("팟타이와 순대볶음"), undefined);
assert.equal(matchRecipe("태국 새우"), undefined);
assert.equal(matchRecipe("팟타이", "unknown-recipe"), undefined);
assert.equal(matchRecipe("팟타이", "mala-tteokbokki"), "mala-tteokbokki");
assert.equal(new Set(pinnedVideos.map(v => v.id)).size, pinnedVideos.length);
for (const video of pinnedVideos) {
  assert.match(video.id, /^[\w-]{11}$/);
  assert.ok(getRecipe(video.recipeSlug) && Number.isFinite(Date.parse(video.published)));
}
const pinned = pinnedVideos.find(v => v.isShort);
const other = pinnedVideos.find(v => !v.isShort && v.recipeSlug !== pinned.recipeSlug);
const prefix = siteConfig.url + "/recipes/";
const sample = feed.parseChannelUploads(
  entry(pinned.id, "새 제목 &amp; 🥘", prefix + other.recipeSlug) +
  entry("demo_123456", "촬영", "https://invalid.example/recipes/mala-tteokbokki") +
  entry("demo_123457", "팟타이", prefix + other.recipeSlug + " " + prefix + pinned.recipeSlug, false) +
  entry("invalid", "무효", ""),
);
assert.equal(sample.length, 3);
assert.equal(sample[0].title, "새 제목 & 🥘");
assert.equal(sample[1].linkedRecipe, undefined);
assert.equal(sample[2].linkedRecipe, undefined);
assert.equal(sample[2].isShort, false);
feed.getChannelUploads = async () => [];
assert.equal((await getRecipeChannel()).length, pinnedVideos.length);
feed.getChannelUploads = async () => sample;
const merged = await getRecipeChannel();
assert.equal(merged.length, pinnedVideos.length + 2);
assert.equal(merged.find(v => v.id === pinned.id).recipeSlug, pinned.recipeSlug);
const RecipeVideos = load("../components/RecipeVideos.tsx").default;
const renderVideos = initial => renderToStaticMarkup(createElement(RecipeVideos, { slug: pinned.recipeSlug, initial }));
assert.equal(renderVideos([]), "");
const player = renderVideos(merged.filter(v => v.recipeSlug === pinned.recipeSlug));
assert.ok(player.includes("유튜브 보기") && !player.includes("<iframe"));
const shelf = renderToStaticMarkup(await load("../app/shorts/page.tsx").default());
for (const clip of merged) {
  assert.equal(shelf.includes("https://www.youtube.com/shorts/" + clip.id), clip.isShort);
  if (clip.isShort && clip.recipeSlug) assert.ok(shelf.includes("/recipes/" + clip.recipeSlug + "#ingredients"));
}

// Replace only browser/codec primitives. Run the actual drawing and export loop.
const gradient = () => ({ addColorStop() {} });
const ctx = {
  save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, beginPath() {}, moveTo() {},
  quadraticCurveTo() {}, stroke() {}, fillRect() {}, arc() {}, fill() {}, fillText() {}, drawImage() {},
  createRadialGradient: gradient, createLinearGradient: gradient,
};
globalThis.document = { fonts: { load: async () => {} }, createElement: () => ({ getContext: () => ctx }) };
globalThis.Image = class {
  async decode() {
    assert.ok(fs.statSync(new URL("../public" + this.src, import.meta.url)).size > 0, this.src);
  }
};
globalThis.VideoEncoder = class {};
let frames, size, mp4;
Object.assign(media, {
  Quality: class {}, BufferTarget: class {}, Mp4OutputFormat: class {}, WebMOutputFormat: class {},
  canEncodeVideo: codec => codec === (mp4 ? "avc" : "vp9"),
  Output: class {
    constructor({ target }) { this.target = target; }
    addVideoTrack(_source, { frameRate }) { assert.equal(frameRate, 30); }
    start() {}
    finalize() { this.target.buffer = new ArrayBuffer(1); }
    cancel() {}
  },
  CanvasSource: class {
    constructor({ width, height }) { size = [width, height]; frames = 0; }
    add(time, duration) { assert.equal(time, frames++ / 30); assert.equal(duration, 1 / 30); }
    close() {}
  },
});
assert.equal(openingFps, 30);
for (const format of ["portrait", "landscape"]) {
  const portrait = format === "portrait";
  const scenes = await Promise.all(tableEntries.map(country => loadOpening(country, format)));
  for (const scene of scenes) {
    const file = scene.country.slug + ".webp";
    assert.equal(scene.street.src, "/atlas/streets/" + (portrait ? "portrait/" : "hd/") + file);
    assert.equal(scene.dish.src, "/atlas/dishes/hd/" + file);
  }
  for (const seconds of [3, 5, 8]) {
    mp4 = seconds !== 5;
    const result = await encodeOpening(scenes[0], format, seconds, new AbortController().signal, () => {});
    assert.deepEqual(size, portrait ? [1080, 1920] : [1920, 1080]);
    assert.equal(frames, seconds * 30);
    assert.equal(result.extension, mp4 ? "mp4" : "webm");
    assert.equal(result.blob.type, "video/" + result.extension);
  }
}
console.log("Creator checks passed:", recipes.length * 2, "Shorts kits, footage captions/audio, calendar, YouTube links,",
  tableEntries.length, "countries and 6 opening settings (mock encoder).");
