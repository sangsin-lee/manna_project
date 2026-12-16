"use client";

import { useEffect, useRef } from "react";
import { height, project, width } from "./atlas-viewport";
import styles from "./ArrivalGlobe.module.css";

type Point = [number, number];
type Vector = [number, number, number];
type Globe = { grid: Vector[][]; dots: { position: Vector; country: string }[] };
const radians = Math.PI / 180;
let globeData: Promise<Globe> | undefined;

function sphere(lon: number, lat: number): Vector {
  const radius = Math.cos(lat * radians);
  return [radius * Math.sin(lon * radians), Math.sin(lat * radians), radius * Math.cos(lon * radians)];
}

// Sample the same Natural Earth paths and projection as the interactive map.
// A temporary offscreen mask encodes each country's index in the red channel.
async function sampleGlobe(): Promise<Globe> {
  const response = await fetch("/atlas/world.svg");
  if (!response.ok) throw new Error("Atlas unavailable");
  const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("No canvas context");
  const countries = Array.from(svg.querySelectorAll("defs path[id]"), (path, index) => {
    ctx.fillStyle = `rgb(${index},0,0)`;
    ctx.fill(new Path2D(path.getAttribute("d") ?? ""));
    return path.id;
  });
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const dots: Globe["dots"] = [];
  // Fewer dots towards the poles keep the spacing even on the sphere.
  for (let lat = -65; lat < 85; lat += 1.2) {
    const count = Math.round(300 * Math.cos(lat * radians));
    for (let i = 0; i < count; i++) {
      const lon = (i * 360) / count - 180;
      const { x, y } = project([lon, lat]);
      const offset = (Math.floor(y) * width + Math.floor(x)) * 4;
      if (pixels[offset + 3] > 127) {
        dots.push({ position: sphere(lon, lat), country: countries[pixels[offset]] });
      }
    }
  }
  const grid: Vector[][] = [];
  for (let lat = -75; lat <= 75; lat += 15) {
    grid.push(Array.from({ length: 181 }, (_, i) => sphere(i * 2, lat)));
  }
  for (let lon = -180; lon < 180; lon += 15) {
    grid.push(Array.from({ length: 91 }, (_, i) => sphere(lon, i * 2 - 90)));
  }
  return { grid, dots };
}

function draw(ctx: CanvasRenderingContext2D, { grid, dots }: Globe,
  code: string, [lon, lat]: Point, remaining: number) {
  const yaw = (lon - 74 * remaining) * radians;
  const tilt = (lat - 18 * remaining) * radians;
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const up = Math.sin(tilt), front = Math.cos(tilt);
  let x = 0, y = 0, depth = 0;

  // Orthographic projection; don't draw points on the far hemisphere.
  function visible([a, b, c]: Vector) {
    const z = a * sin + c * cos;
    depth = b * up + z * front;
    x = (a * cos - c * sin) * 200;
    y = (z * up - b * front) * 200;
    return depth > 0;
  }

  ctx.clearRect(-200, -200, 400, 400);
  ctx.beginPath();
  for (const line of grid) {
    let connected = false;
    for (const point of line) {
      if (visible(point)) {
        if (connected) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        connected = true;
      } else connected = false;
    }
  }
  ctx.lineWidth = 0.65;
  ctx.strokeStyle = "rgba(158, 206, 237, .24)";
  ctx.stroke();

  const glow = ctx.createLinearGradient(-120, -160, 120, 160);
  glow.addColorStop(0, "#ffce74");
  glow.addColorStop(0.45, "#ff8534");
  glow.addColorStop(1, "#cd4828");
  const continents = new Path2D(), destination = new Path2D();
  for (const { position, country } of dots) {
    if (!visible(position)) continue;
    const selected = country === code;
    const path = selected ? destination : continents;
    const r = (selected ? 2 : 1.5) * (0.55 + 0.45 * depth);
    path.moveTo(x + r, y);
    path.arc(x, y, r, 0, Math.PI * 2);
  }
  ctx.fillStyle = glow;
  ctx.fill(continents);
  ctx.fillStyle = "#ffef9e";
  ctx.fill(destination);

  if (!visible(sphere(lon, lat))) return;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, 28);
  halo.addColorStop(0, "#fff5b1");
  halo.addColorStop(0.23, "#ff6316");
  halo.addColorStop(1, "rgba(255, 63, 5, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(x - 28, y - 28, 56, 56);
  ctx.strokeStyle = ctx.fillStyle = "#fff9d4";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
}

export default function ArrivalGlobe({ point: [lon, lat], code }: { point: Point; code: string }) {
  const globe = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = globe.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return;
    ctx.setTransform(2, 0, 0, 2, 400, 400);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let start: number | undefined;
    let data: Globe | undefined;
    let loading = false;

    function turn(now: number) {
      if (!visible || !ctx || !data) return;
      start ??= now;
      const progress = motion.matches ? 1 : Math.min(1, (now - start) / 1100);
      draw(ctx, data, code, [lon, lat], (1 - progress) ** 3);
      if (progress < 1) frame = requestAnimationFrame(turn);
    }

    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (!visible || loading) return;
      loading = true;
      try {
        data ??= await (globeData ??= sampleGlobe());
        if (visible) {
          node.style.removeProperty("opacity");
          frame = requestAnimationFrame(turn);
        }
      } catch {
        globeData = undefined;
        if (visible) node.style.opacity = "0";
      } finally {
        loading = false;
      }
    });
    observer.observe(node);
    return () => {
      visible = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [code, lon, lat]);

  return <canvas ref={globe} width={800} height={800} className={styles.globe} aria-hidden="true" />;
}
