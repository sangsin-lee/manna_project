import { VOICE_LEAD, type Caption, type TimedScene } from "./video-project";

export type AudioCue = { start: number; buffer: AudioBuffer };

export function voiceCues(scenes: TimedScene[], offset: number): AudioCue[] {
  return scenes.flatMap((scene) => scene.clip
    ? [{ start: scene.start + VOICE_LEAD + offset, buffer: scene.clip.buffer }]
    : []);
}

export function voiceCaptions(scenes: TimedScene[], offset: number, duration: number): Caption[] {
  return scenes.flatMap((scene) => scene.captions)
    .filter((cue) => cue.start + offset < duration)
    .map((cue) => ({ text: cue.text, start: cue.start + offset, end: Math.min(duration, cue.end + offset) }));
}

// Without recorded timings, fit the full script to the footage in reading order.
// Use cumulative boundaries so adjacent cues share exactly the same timestamp.
export function recipeCaptions(scenes: TimedScene[], title: string, duration: number): Caption[] {
  const lines = scenes.flatMap((scene) => scene.captions.map((cue) => cue.text));
  if (!lines.length) return [{ text: title, start: 0, end: duration }];
  const weights = lines.map((text) => Math.max(10, Array.from(text).length));
  const total = weights.reduce((sum, n) => sum + n, 0);
  let elapsed = 0;
  return lines.map((text, index) => {
    const start = elapsed / total * duration;
    elapsed += weights[index];
    return { text, start, end: elapsed / total * duration };
  });
}

export function captionAt(cues: Caption[], time: number) {
  return cues.find((cue) => cue.start <= time && time < cue.end)?.text.trim() ?? "";
}

export function captionProblem(cues: Caption[], duration: number) {
  for (const [i, cue] of cues.entries()) {
    if (!cue.text.trim()) return `${i + 1}번 자막 내용을 입력해 주세요.`;
    if (!(cue.start >= 0 && cue.start < cue.end && cue.end <= duration)) {
      return `${i + 1}번 자막의 시작과 끝을 영상 길이 안에서 순서대로 입력해 주세요.`;
    }
    if (i > 0 && cues[i - 1].end > cue.start) return `${i}번과 ${i + 1}번 자막 시간이 겹칩니다.`;
  }
  return "";
}

// Both the transparent preview overlay and the encoded frames use this renderer.
export function paintCaption(ctx: CanvasRenderingContext2D, text: string) {
  if (!text) return;
  const { width, height } = ctx.canvas;
  const size = Math.min(width * .051, height * .052);
  const limit = width * .81;
  ctx.save();
  ctx.font = `bold ${size}px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines: string[] = [];
  let line = "";
  for (const char of text) {
    if (line && ctx.measureText(line + char).width > limit) {
      const space = line.lastIndexOf(" ");
      const split = space > line.length * .6 ? space + 1 : line.length;
      lines.push(line.slice(0, split).trim());
      line = line.slice(split);
    }
    line += char;
  }
  if (line.trim()) lines.push(line.trim());
  const lineHeight = size * 1.32;
  const boxHeight = lines.length * lineHeight + size * .55;
  const boxWidth = Math.min(limit, Math.max(...lines.map((s) => ctx.measureText(s).width))) + size;
  const top = height * (height > width ? .80 : .90) - boxHeight;
  ctx.fillStyle = "rgba(12, 23, 18, .84)";
  ctx.beginPath();
  ctx.roundRect((width - boxWidth) / 2, top, boxWidth, boxHeight, size * .3);
  ctx.fill();
  ctx.fillStyle = "#fffdf4";
  lines.forEach((s, i) => ctx.fillText(s, width / 2, top + size * .29 + lineHeight * (i + .5), limit));
  ctx.restore();
}

// Schedule only the part of a cue that falls inside this playback or render window.
export function playCue(destination: AudioNode, cue: AudioCue, from: number, to: number, now = 0) {
  const start = Math.max(cue.start, from);
  const end = Math.min(cue.start + cue.buffer.duration, to);
  if (start >= end) return;
  const source = destination.context.createBufferSource();
  source.buffer = cue.buffer;
  source.connect(destination);
  source.start(now + start - from, start - cue.start, end - start);
  return source;
}
