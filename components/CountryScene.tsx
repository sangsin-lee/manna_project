"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import styles from "./CountryScene.module.css";

type SceneProps = {
  slug: string;
  english: string;
  variant: "journey" | "season" | "archive" | "strip";
};

// The archive switches to a tall half-width cover at its lg grid breakpoint.
const portraitMedia: Partial<Record<SceneProps["variant"], string>> = {
  journey: "(max-aspect-ratio: 3/4)",
  archive: "(min-width: 64rem)",
};

// Reserve enough horizontal pixels to cover the full height of each card.
const streetSizes = {
  season: "(max-width: 600px) 100vw, 820px",
  strip: "(max-width: 640px) 100vw, min(65vw, 840px)",
  archive: "(max-width: 640px) 600px, 1024px",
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
  const journey = variant === "journey";
  const street = `/atlas/streets/hd/${slug}.webp`;
  const dish = `${variant === "season" ? "season-" : ""}${slug}.webp`;

  function look(x: number, y: number) {
    const style = surface.current?.style;
    style?.setProperty("--look-x", x.toFixed(3));
    style?.setProperty("--look-y", y.toFixed(3));
  }

  return (
    <div ref={surface} className={styles.scene} data-scene={variant} aria-hidden="true"
      style={{
        "--letter-height": Math.min(20, 63 / longer) + "cqw",
      } as CSSProperties}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        look((event.clientX - bounds.left) / bounds.width - 0.5, (event.clientY - bounds.top) / bounds.height - 0.5);
      }}
      onPointerLeave={() => look(0, 0)}>
      <picture className={styles.street}>
        {portraitMedia[variant] && (
          <source media={portraitMedia[variant]} srcSet={`/atlas/streets/portrait/${slug}.webp`} />
        )}
        {!journey && (
          <source sizes={streetSizes[variant]}
            srcSet={`/atlas/streets/compact/${slug}.webp 1080w, ${street} 1672w`} />
        )}
        <Image unoptimized fill src={street} alt="" loading={loading} fetchPriority={journey ? "high" : "auto"} />
      </picture>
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
          <picture>
            {!journey && (
              <source sizes={variant === "strip" ? "180px" : "260px"}
                srcSet={`/atlas/dishes/compact/${dish} 416w, /atlas/dishes/hd/${dish} 800w`} />
            )}
            <Image unoptimized width={800} height={800} loading={loading}
              src={`/atlas/dishes/hd/${dish}`} alt="" />
          </picture>
        </div>
      </div>
    </div>
  );
}
