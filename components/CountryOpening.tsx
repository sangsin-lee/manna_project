"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { drawOpeningFrame, encodeOpening, loadOpening, openingFps, type OpeningCountry } from "@/lib/country-opening";
import { dimensions, type VideoFormat } from "@/lib/video-project";
import styles from "./CountryOpening.module.css";

type Props = {
  countries: OpeningCountry[];
  initialCountry: OpeningCountry;
  initialFormat: VideoFormat;
};
type Result = { url: string; extension: string };

export default function CountryOpening({ countries, initialCountry, initialFormat }: Props) {
  const [country, setCountry] = useState(initialCountry);
  const [format, setFormat] = useState(initialFormat);
  const [seconds, setSeconds] = useState(5);
  const [scene, setScene] = useState<Awaited<ReturnType<typeof loadOpening>> | null>(null);
  const [retry, setRetry] = useState(0);
  const [position, setPosition] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [percent, setPercent] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const encoder = useRef<AbortController | null>(null);
  const startTime = useRef(0);
  const busy = percent !== null;
  const portrait = format === "portrait";
  const { width, height } = dimensions(format);

  useEffect(() => {
    let active = true;
    loadOpening(country, format).then((assets) => {
      if (active) setScene(assets);
    }).catch(() => {
      if (active) setError("거리 또는 음식 이미지를 불러오지 못했어요.");
    });
    return () => { active = false; };
  }, [country, format, retry]);

  useEffect(() => {
    if (canvas.current && scene) drawOpeningFrame(canvas.current, scene, position ?? .42);
  }, [scene, position, result]);

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    const frameCount = seconds * openingFps;
    const tick = (now: number) => {
      const index = Math.max(0, Math.floor((now - startTime.current) * openingFps / 1000));
      setPosition(Math.min(index, frameCount) / frameCount);
      if (index >= frameCount) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, seconds]);

  useEffect(() => () => encoder.current?.abort(), []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url); }, [result]);

  function choose(next: OpeningCountry, ratio: VideoFormat, duration: number) {
    const sceneChanged = next.slug !== country.slug || ratio !== format;
    if (busy || (!sceneChanged && duration === seconds)) return;
    if (sceneChanged) {
      const url = new URL(window.location.href);
      url.searchParams.set("country", next.slug);
      url.searchParams.set("format", ratio);
      window.history.replaceState(null, "", url);
      setScene(null);
      setCountry(next);
      setFormat(ratio);
    }
    setSeconds(duration);
    setPlaying(false);
    setPosition(null);
    setResult(null);
    if (scene || sceneChanged) setError("");
  }

  function togglePlayback() {
    if (!playing) {
      const offset = position !== null && position < 1 ? position : 0;
      startTime.current = performance.now() - offset * seconds * 1000;
    }
    setPlaying(!playing);
  }

  async function render() {
    if (encoder.current || !scene) return;
    const controller = new AbortController();
    encoder.current = controller;
    setPlaying(false);
    setPosition(null);
    setError("");
    setPercent(0);
    try {
      const video = await encodeOpening(scene, format, seconds, controller.signal, setPercent);
      if (!controller.signal.aborted) {
        setResult({ url: URL.createObjectURL(video.blob), extension: video.extension });
      }
    } catch (cause) {
      if (!controller.signal.aborted) {
        setError(cause instanceof Error ? cause.message : "영상 제작이 중단됐어요. 다시 시도해 주세요.");
      }
    } finally {
      encoder.current = null;
      setPercent(null);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <Link className={styles.back} href="/videos/studio">← 영상 제작실</Link>
        <div className={styles.workspace}>
          <section className={styles.settings}>
            <p className={styles.eyebrow}>MANNA TABLE &nbsp; / &nbsp; OPENING FILM</p>
            <h1>나라별 식탁 오프닝</h1>
            <p className={styles.lead}>밤거리에 대표 요리가 등장하는 첫 장면을 만드세요.</p>
            <fieldset disabled={busy} className={styles.controls}>
              <label htmlFor="opening-country">나라와 대표 요리</label>
              <select id="opening-country" value={country.slug}
                onChange={(e) => choose(countries[e.target.selectedIndex], format, seconds)}>
                {countries.map((item) => (
                  <option key={item.slug} value={item.slug}>{item.name} · {item.dish}</option>
                ))}
              </select>
              <fieldset>
                <legend>화면 비율</legend>
                <div className={styles.choices}>
                  <button type="button" aria-pressed={portrait} onClick={() => choose(country, "portrait", seconds)}>
                    <span className={styles.phone} aria-hidden="true" />쇼츠 세로 9:16
                  </button>
                  <button type="button" aria-pressed={!portrait} onClick={() => choose(country, "landscape", seconds)}>
                    <span className={styles.wide} aria-hidden="true" />가로 16:9
                  </button>
                </div>
              </fieldset>
              <fieldset>
                <legend>영상 길이</legend>
                <div className={styles.choices}>
                  {[3, 5, 8].map((value) => (
                    <button type="button" key={value} aria-pressed={seconds === value}
                      onClick={() => choose(country, format, value)}>{value}초</button>
                  ))}
                </div>
              </fieldset>
            </fieldset>

            <div className={styles.export}>
              <p>{width} × {height} &nbsp; · &nbsp; {openingFps}fps &nbsp; · &nbsp; 무음</p>
              {result ? (
                <a className={styles.primary} href={result.url}
                  download={`manna-${country.slug}-${portrait ? "9x16" : "16x9"}-${seconds}s.${result.extension}`}>
                  {result.extension === "mp4" ? "MP4" : "WebM"} 내려받기 ↓
                </a>
              ) : busy ? (
                <div className={styles.progress} role="status">
                  <progress value={percent} max="100" aria-label="영상 제작 진행률" />
                  <span>제작 중 {percent}%</span>
                  <button type="button" onClick={() => encoder.current?.abort()}>취소</button>
                </div>
              ) : (
                <button type="button" className={styles.primary} disabled={!scene} onClick={render}>
                  오프닝 영상 만들기
                </button>
              )}
              {error && <p className={styles.error} role="alert">{error}{" "}
                {!scene && <button type="button" onClick={() => { setError(""); setRetry(retry + 1); }}>다시 불러오기</button>}
              </p>}
              <p className={styles.note} role="status">{result
                ? "영상이 완성됐어요. 설정을 바꾸거나 페이지를 나가기 전에 저장해 주세요."
                : "브라우저에서 MP4로 만듭니다. MP4 저장을 지원하지 않으면 WebM으로 만듭니다."}</p>
            </div>
            <Link href={`/countries?country=${country.slug}`} className={styles.more}>{country.name}의 식탁 둘러보기 →</Link>
          </section>

          <section className={styles.preview} aria-label="오프닝 미리 보기">
            <div className={styles.stage} data-portrait={portrait}>
              {result ? (
                <video src={result.url} controls playsInline muted aria-label="완성된 오프닝" />
              ) : (
                <canvas ref={canvas} width={width} height={height} aria-label={`${country.name}의 식탁 · ${country.dish}`} />
              )}
              {!scene && <p>{error ? "화면 준비 실패" : "밤거리를 불러오는 중…"}</p>}
            </div>
            {!result && <div className={styles.playback}>
              <button type="button" disabled={!scene || busy} onClick={togglePlayback}>
                {playing ? "Ⅱ 일시 정지" : position === 1 ? "↺ 다시 재생" : "▶ 재생"}
              </button>
              <input type="range" min="0" max={seconds} step="0.01" value={(position ?? 0) * seconds}
                disabled={!scene || busy} aria-label="미리 보기 재생 위치"
                onChange={(event) => { setPlaying(false); setPosition(Number(event.target.value) / seconds); }} />
              <span>{((position ?? 0) * seconds).toFixed(1)} / {seconds}초</span>
            </div>}
          </section>
        </div>
      </div>
    </main>
  );
}
