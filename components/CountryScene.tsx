"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import styles from "./CountryScene.module.css";

type SceneProps = {
  slug: string;
  english: string;
  variant: "journey" | "season" | "archive" | "strip";
};

// Keep the far end of a street in frame when a wide painting fills a portrait screen.
const vanishingPoints: Record<string, number> = {
  japan: 59, italy: 54, korea: 54, france: 54, china: 57, "hong-kong": 53,
  macau: 55, vietnam: 55, thailand: 53, indonesia: 52, india: 55, usa: 48,
  switzerland: 46, sweden: 53, georgia: 61, greece: 45, turkiye: 53,
  morocco: 48, egypt: 56, spain: 55, mexico: 53, peru: 56, brazil: 47,
  lebanon: 57, australia: 46,
};

// A hanging cable sits in front of the distant street and passes overhead on scroll.
function Festoon() {
  return (
    <svg className={styles.wire} viewBox="0 0 1200 200" fill="none">
      <path d="M0 0Q600 272 1200 0" stroke="#1e1110" strokeWidth="2" />
      {Array.from({ length: 19 }, (_, index) => {
        const t = (index + 1) / 20;
        return <g key={index} transform={`translate(${1200 * t} ${544 * t * (1 - t)})`}>
          <path d="M-2 0h4l1 9h-6Z" fill="#311f19" />
          <circle cy="12" r="4" fill="#fff4be" />
        </g>;
      })}
    </svg>
  );
}

export default function CountryScene({ slug, english, variant }: SceneProps) {
  const surface = useRef<HTMLDivElement>(null);
  const name = english.toUpperCase();
  const split = name.includes(" ") ? name.indexOf(" ") :
    Math.round((name.length - (slug === "japan" ? 1 : 0)) / 2);
  const parts = [name.slice(0, split), name.slice(split).trim()];
  const longer = Math.max(...parts.map((part) => part.length));
  const loading = variant === "season" ? "lazy" : "eager";

  function look(x: number, y: number) {
    const style = surface.current?.style;
    style?.setProperty("--look-x", x.toFixed(3));
    style?.setProperty("--look-y", y.toFixed(3));
  }

  return (
    <div ref={surface} className={styles.scene} data-scene={variant} aria-hidden="true"
      style={{
        "--letter-height": Math.min(20, 63 / longer) + "cqw",
        "--point": (vanishingPoints[slug] ?? 50) + "%",
      } as CSSProperties}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        look((event.clientX - bounds.left) / bounds.width - 0.5, (event.clientY - bounds.top) / bounds.height - 0.5);
      }}
      onPointerLeave={() => look(0, 0)}>
      <div className={styles.street}>
        <Image unoptimized fill src={`/atlas/streets/${slug}.webp`} alt="" loading={loading} />
      </div>
      <div className={styles.shade} />
      {variant === "journey" && <><Festoon /><Festoon /></>}
      <div className={styles.title}>
        {parts.map((part, i) => (
          <svg key={i} className={styles.half} viewBox="0 0 300 120" preserveAspectRatio="none"
            style={{ "--share": part.length / (parts[0].length + parts[1].length) } as CSSProperties}>
            <text x="150" y="105" textLength="296" lengthAdjust="spacingAndGlyphs" textAnchor="middle">{part}</text>
          </svg>
        ))}
      </div>
      <div className={styles.dish}>
        <div className={styles.lift}>
          <Image unoptimized width={416} height={416} loading={loading}
            src={`/atlas/dishes/${variant === "season" ? "season-" : ""}${slug}.webp`} alt="" />
        </div>
      </div>
    </div>
  );
}
