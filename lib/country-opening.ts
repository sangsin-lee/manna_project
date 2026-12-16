import type { AtlasTable } from "./atlas";
import { dimensions, type VideoFormat } from "./video-project";

export type OpeningCountry = Pick<AtlasTable, "slug" | "name" | "english" | "dish">;
export const openingFps = 30;

const display = '"Manna Opening", Impact, "Arial Black", sans-serif';

async function loadImage(path: string) {
  const image = new Image();
  image.src = path;
  await image.decode();
  return image;
}

export async function loadOpening(country: OpeningCountry, format: VideoFormat) {
  const folder = format === "portrait" ? "portrait" : "hd";
  const [street, dish] = await Promise.all([
    loadImage(`/atlas/streets/${folder}/${country.slug}.webp`),
    loadImage(`/atlas/dishes/hd/${country.slug}.webp`),
    document.fonts.load(`100px ${display}`).catch(() => null),
  ]);
  return { country, street, dish };
}

type Opening = Awaited<ReturnType<typeof loadOpening>>;

// A normalized playhead lets the scrubber and the encoder draw identical frames.
function ease(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function festoon(ctx: CanvasRenderingContext2D, width: number, height: number, depth: number, time: number) {
  const portrait = width < height;
  const scale = 1 / (1 - depth * .55);
  const span = width * (portrait ? 1.45 : 1.21);
  const sag = height * (portrait ? .105 : .21);
  ctx.save();
  ctx.translate(width / 2, height * (.055 - .52 * (scale - 1)));
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-span / 2, 0);
  ctx.quadraticCurveTo(0, sag * 2, span / 2, 0);
  ctx.strokeStyle = "#211419";
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 1; i < 20; i++) {
    const u = i / 20;
    const x = span * (u - .5);
    const y = 4 * sag * u * (1 - u);
    ctx.fillStyle = "#211419";
    ctx.fillRect(x - 3, y, 6, 16);
    const radius = 37 + Math.sin(i * 9 + time * 10) * 7;
    const halo = ctx.createRadialGradient(x, y + 20, 2, x, y + 20, radius);
    halo.addColorStop(0, "#ffc347ec");
    halo.addColorStop(1, "#ff720000");
    ctx.fillStyle = halo;
    ctx.fillRect(x - radius, y + 20 - radius, 2 * radius, 2 * radius);
    ctx.fillStyle = "#fff7c6";
    ctx.beginPath();
    ctx.arc(x, y + 20, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function lettering(ctx: CanvasRenderingContext2D, country: OpeningCountry, move: number, portrait: boolean) {
  const name = country.english.toUpperCase();
  const gap = name.indexOf(" ");
  const split = gap > 0 ? gap : Math.round((name.length - (country.slug === "japan" ? 1 : 0)) / 2);
  const parts = [name.slice(0, split), name.slice(split).trim()];
  const longer = Math.max(...parts.map((part) => part.length));
  ctx.fillStyle = "#ffeabe";
  ctx.font = `${portrait ? Math.min(276, 1640 / name.length) : Math.min(365, 1220 / longer)}px ${display}`;
  if (portrait) {
    ctx.fillText(name, 540, 560 - 330 * move, 900);
    return;
  }
  ctx.fillText(parts[0], 354 - move * 760, 516, 570);
  ctx.fillText(parts[1], 1566 + move * 760, 516, 570);
}

export function drawOpeningFrame(canvas: HTMLCanvasElement, scene: Opening, t: number) {
  const { country, street, dish } = scene;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("영상 화면을 만들지 못했습니다.");
  const { width, height } = canvas;
  const portrait = height > width;
  const enter = ease(t / .19);
  const leave = ease((t - .69) / .24);
  const approach = t * .22 + ease((t - .63) / .37) * .78;
  const zoom = 1.01 + .12 * approach;

  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(street, width * (1 - zoom) / 2, height * (1 - zoom) * .56, width * zoom, height * zoom);
  const shade = ctx.createLinearGradient(0, 0, 0, height);
  shade.addColorStop(0, "#0b0918cb");
  shade.addColorStop(.42, "#1b0c1257");
  shade.addColorStop(.78, "#100914bf");
  shade.addColorStop(1, "#0c0b16e8");
  ctx.globalAlpha = 1 - leave * .58;
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = 1;
  festoon(ctx, width, height, approach, t);
  if (approach > .4) {
    ctx.globalAlpha = ease((approach - .4) / .48);
    festoon(ctx, width, height, approach - 1.05, t + .7);
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#0c0306cb";
  ctx.shadowOffsetY = 6;
  ctx.shadowBlur = 22;
  ctx.globalAlpha = enter * (1 - leave);
  lettering(ctx, country, (1 - enter) * .62 + leave, portrait);

  const served = ease((t - .045) / .2);
  const size = (portrait ? 690 : 560) * (.52 + .48 * served + .035 * Math.sin(t * Math.PI) + .78 * leave);
  ctx.save();
  ctx.globalAlpha = served * (1 - leave);
  ctx.translate(width / 2, height * (portrait ? .505 : .47) + (1 - served) * 142 + 13 * Math.sin(t * 8));
  ctx.rotate(-.2 * (1 - served) + .015 * Math.cos(t * 9));
  ctx.shadowOffsetY = 24;
  ctx.shadowBlur = 42;
  ctx.drawImage(dish, -size / 2, -size / 2, size, size);
  ctx.restore();

  const caption = ease((t - .13) / .14);
  ctx.globalAlpha = caption * (1 - ease((t - .66) / .16));
  const base = height * (portrait ? .73 : .812) + 45 * (1 - caption);
  ctx.fillStyle = "#fff4de";
  ctx.font = `bold ${portrait ? 72 : 62}px Batang, "바탕", serif`;
  ctx.fillText(`${country.name}의 식탁`, width / 2, base, width * .8);
  ctx.font = `bold ${portrait ? 44 : 36}px "Malgun Gothic", sans-serif`;
  ctx.fillStyle = "#ffd392";
  ctx.fillText(country.dish, width / 2, base + (portrait ? 90 : 76), width * .78);
  ctx.globalAlpha = 1 - leave;
  ctx.textAlign = "left";
  ctx.font = 'bold 36px Batang, "바탕", serif';
  ctx.fillStyle = "#fff4de";
  ctx.fillText("만나의 식탁", width * .055, height * .075);
  ctx.restore();
}

export async function encodeOpening(
  scene: Opening,
  format: VideoFormat,
  seconds: number,
  signal: AbortSignal,
  progress: (percent: number) => void,
) {
  const unsupported = "이 브라우저에서는 Full HD 영상을 저장할 수 없어요. 최신 Chrome 또는 Edge로 열어 주세요.";
  if (!globalThis.VideoEncoder) throw new Error(unsupported);
  const media = await import("mediabunny");
  const size = dimensions(format);
  const quality = new media.Quality({ bitrate: 12_000_000, bitrateMode: "variable" });
  const options = { ...size, frameRate: openingFps, quality };
  const mp4 = await media.canEncodeVideo("avc", options);
  if (!mp4 && !await media.canEncodeVideo("vp9", options)) throw new Error(unsupported);
  signal.throwIfAborted();
  const canvas = Object.assign(document.createElement("canvas"), size);
  const target = new media.BufferTarget();
  const output = new media.Output({
    target,
    format: mp4 ? new media.Mp4OutputFormat({ fastStart: "in-memory" }) : new media.WebMOutputFormat(),
  });
  const source = new media.CanvasSource(canvas, { codec: mp4 ? "avc" : "vp9", quality, keyFrameInterval: 1 });
  output.addVideoTrack(source, { frameRate: openingFps });
  try {
    await output.start();
    const count = seconds * openingFps;
    for (let frame = 0; frame < count; frame++) {
      signal.throwIfAborted();
      drawOpeningFrame(canvas, scene, frame / count);
      await source.add(frame / openingFps, 1 / openingFps);
      if (frame % 6 === 0) {
        progress(Math.round(98 * frame / count));
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
    }
    source.close();
    signal.throwIfAborted();
    await output.finalize();
    signal.throwIfAborted();
    if (!target.buffer?.byteLength) throw new Error("영상 파일을 만들지 못했어요.");
    return {
      extension: mp4 ? "mp4" : "webm",
      blob: new Blob([target.buffer], { type: mp4 ? "video/mp4" : "video/webm" }),
    };
  } catch (error) {
    if (output.state !== "canceled" && output.state !== "finalized") await output.cancel();
    throw error;
  } finally {
    canvas.width = canvas.height = 0;
  }
}
