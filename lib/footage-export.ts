import {
  ALL_FORMATS, AudioBufferSink, AudioBufferSource, BlobSource, BufferTarget, CanvasSink, CanvasSource,
  Input, Mp4OutputFormat, Output, Quality, WebMOutputFormat, canEncodeAudio, canEncodeVideo,
} from "mediabunny";
import { MAX_DURATION, type Caption } from "./video-project";
import { captionAt, paintCaption, playCue, type AudioCue } from "./footage-project";

const fps = 30;
const sampleRate = 48_000;
const open = (file: File) => new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });

export async function inspectFootage(file: File) {
  const input = open(file);
  try {
    if (!await input.canRead()) throw new Error("MP4, MOV 또는 WebM 동영상 파일을 선택해 주세요.");
    const video = await input.getPrimaryVideoTrack();
    if (!video) throw new Error("영상 트랙이 없습니다. 동영상 파일을 선택해 주세요.");
    const audio = await input.getPrimaryAudioTrack();
    const start = Math.max(0, await video.getFirstTimestamp());
    const duration = await video.computeDuration() - start;
    if (!Number.isFinite(duration) || duration <= 0 || duration > MAX_DURATION) {
      throw new Error("길이를 확인할 수 있는 10분 이내의 영상이 필요합니다.");
    }
    if (!await video.canDecode()) throw new Error("이 브라우저에서 영상을 편집할 수 없습니다. H.264 MP4 또는 VP9 WebM으로 변환해 주세요.");
    const w = await video.getDisplayWidth();
    const h = await video.getDisplayHeight();
    const ratio = Math.min(1, 1920 / Math.max(w, h), 1080 / Math.min(w, h));
    const even = (value: number) => Math.max(2, Math.round(value * ratio / 2) * 2);
    return {
      file, duration, start, width: even(w), height: even(h),
      hasAudio: !!audio, canMix: !!audio && await audio.canDecode(),
    };
  } finally {
    input.dispose();
  }
}

export type Footage = Awaited<ReturnType<typeof inspectFootage>>;
type Mix = { original: number; narration: number; voices: AudioCue[] };

// Decode sound in bounded windows instead of reading a whole camera file into memory.
async function mixAudio(input: Input, footage: Footage, mix: Mix, output: AudioBufferSource, signal: AbortSignal) {
  const track = mix.original ? await input.getPrimaryAudioTrack() : null;
  const packets = track ? new AudioBufferSink(track).buffers() : null;
  const samples = Math.ceil(footage.duration * sampleRate);
  try {
    let packet = await packets?.next();
    for (let first = 0; first < samples; first += sampleRate * 4) {
      signal.throwIfAborted();
      const count = Math.min(samples - first, sampleRate * 4);
      const ctx = new OfflineAudioContext(2, count, sampleRate);
      const from = first / sampleRate;
      const to = (first + count) / sampleRate;
      const original = ctx.createGain();
      original.gain.value = mix.original;
      original.connect(ctx.destination);
      while (packet && !packet.done) {
        signal.throwIfAborted();
        const { timestamp, buffer } = packet.value;
        const start = timestamp - footage.start;
        if (start >= to) break;
        playCue(original, { start, buffer }, from, to);
        if (start + buffer.duration > to) break;
        packet = await packets?.next();
      }
      const narration = ctx.createGain();
      narration.gain.value = mix.narration;
      narration.connect(ctx.destination);
      for (const cue of mix.voices) playCue(narration, cue, from, to);
      await output.add(await ctx.startRendering());
    }
    output.close();
  } finally {
    await packets?.return();
  }
}

export async function exportFootage(
  footage: Footage, captions: Caption[], mix: Mix, signal: AbortSignal, progress: (percent: number) => void,
) {
  const { width, height, duration, start } = footage;
  const quality = new Quality({ bitrate: 8_000_000, bitrateMode: "variable" });
  const withSound = (footage.canMix && mix.original > 0) || (mix.voices.length > 0 && mix.narration > 0);
  const picture = { width, height, frameRate: fps, quality };
  const sound = { numberOfChannels: 2, sampleRate };
  const mp4 = await canEncodeVideo("avc", picture) && (!withSound || await canEncodeAudio("aac", sound));
  if (!mp4 && !(await canEncodeVideo("vp9", picture) && (!withSound || await canEncodeAudio("opus", sound)))) {
    throw new Error("이 영상의 저장 형식을 지원하지 않습니다. 최신 Chrome 또는 Edge에서 열어 주세요.");
  }
  signal.throwIfAborted();
  const extension = mp4 ? "mp4" : "webm";
  const target = new BufferTarget();
  const output = new Output({ target, format: mp4 ? new Mp4OutputFormat({ fastStart: "in-memory" }) : new WebMOutputFormat() });
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("영상을 그릴 화면을 준비할 수 없습니다.");
  const video = new CanvasSource(canvas, { codec: mp4 ? "avc" : "vp9", quality });
  output.addVideoTrack(video, { frameRate: fps });
  const audio = withSound ? new AudioBufferSource({ codec: mp4 ? "aac" : "opus", quality: new Quality({ bitrate: 160_000 }) }) : null;
  if (audio) output.addAudioTrack(audio);
  const input = open(footage.file);
  async function drawFrames() {
    const track = await input.getPrimaryVideoTrack();
    if (!track || !ctx) throw new Error("원본 영상을 열 수 없습니다.");
    const sink = new CanvasSink(track, { width, height, fit: "contain", poolSize: 2 });
    const times = Array.from({ length: Math.ceil(duration * fps) }, (_, i) => start + i / fps);
    let index = 0;
    for await (const frame of sink.canvasesAtTimestamps(times)) {
      signal.throwIfAborted();
      if (!frame) throw new Error("원본에서 일부 장면을 읽지 못했습니다. 다른 동영상을 선택해 주세요.");
      const time = index / fps;
      ctx.drawImage(frame.canvas, 0, 0);
      paintCaption(ctx, captionAt(captions, time));
      await video.add(time, Math.min(1 / fps, duration - time));
      if (++index % 10 === 0) progress(Math.floor(98 * index / times.length));
    }
    video.close();
  }

  const tasks: Promise<void>[] = [];
  try {
    await output.start();
    // Feed both tracks concurrently to respect muxer backpressure.
    tasks.push(drawFrames());
    if (audio) tasks.push(mixAudio(input, footage, mix, audio, signal));
    await Promise.all(tasks);
    signal.throwIfAborted();
    await output.finalize();
    signal.throwIfAborted();
    if (!target.buffer) throw new Error("영상을 저장하지 못했습니다.");
    return { file: new Blob([target.buffer], { type: "video/" + extension }), extension };
  } catch (error) {
    if (output.state !== "finalized" && output.state !== "canceled") await output.cancel();
    await Promise.allSettled(tasks);
    throw error;
  } finally {
    input.dispose();
    canvas.width = canvas.height = 0;
  }
}
