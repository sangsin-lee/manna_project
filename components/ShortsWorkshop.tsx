"use client";

import { useState } from "react";
import Link from "next/link";
import type { ShortsCopy, ShortsAngle, StudioRecipe } from "@/lib/shorts-kit";
import { buildScenes, buildTimeline, shortDrafts, timelineDuration, type DraftScene } from "@/lib/video-project";
import styles from "./ShortsWorkshop.module.css";

const labels: Record<keyof ShortsCopy, string> = {
  title: "영상 제목", script: "한국어 대본", description: "설명란", hashtags: "해시태그",
};

export default function ShortsWorkshop({ recipe, onApply, onDownload }: {
  recipe: StudioRecipe;
  onApply: (drafts: DraftScene[], tool: "footage" | "slides") => void;
  onDownload: (text: string, name: string) => void;
}) {
  const [angle, setAngle] = useState<ShortsAngle>("tip");
  const [versions, setVersions] = useState(recipe.shorts);
  const [feedback, setFeedback] = useState("");
  const copy = versions[angle];
  const drafts = shortDrafts(recipe, copy.script);
  const seconds = Math.ceil(timelineDuration(buildTimeline(buildScenes(drafts))));
  const valid = seconds > 0 && seconds <= 600 && drafts.length <= 100;
  const all = (Object.keys(labels) as (keyof ShortsCopy)[]).map(key =>
    `[${labels[key]}]\n${copy[key]}`).join("\n\n");

  async function copyText(name: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(name + " 복사 완료");
    } catch {
      setFeedback("자동 복사를 허용하지 않는 브라우저입니다. 입력란의 글을 직접 선택하거나 파일로 저장하세요.");
    }
  }

  function field(key: keyof ShortsCopy, rows: number) {
    return (
      <div className={styles.field} data-part={key}>
        <div>
          <label htmlFor={"short-" + key}>{labels[key]}</label>
          {key === "title" && <span>{copy.title.length} / 100</span>}
          <button type="button" onClick={() => copyText(labels[key], copy[key])}
            aria-label={labels[key] + " 복사"}>복사</button>
        </div>
        <textarea rows={rows} id={"short-" + key} value={copy[key]}
          maxLength={key === "title" ? 100 : key === "hashtags" ? 500 : 4000}
          onChange={event => {
            setFeedback("");
            setVersions({ ...versions, [angle]: { ...copy, [key]: event.target.value } });
          }}/>
      </div>
    );
  }

  return (
    <section className={styles.workshop} aria-label="쇼츠 원고">
      <div className={styles.paper}>
        <div className={styles.title}>
          <h2>쇼츠 대본</h2>
          <div className={styles.angles}>
            {(["tip", "story"] as const).map(value =>
              <button type="button" key={value} aria-pressed={angle === value}
                onClick={() => { setAngle(value); setFeedback(""); }}>
                {value === "tip" ? "요리 팁" : "음식 이야기"}
              </button>)}
          </div>
        </div>
        <p>레시피로 만든 두 가지 초안입니다. 줄을 바꾸면 새 장면이 시작됩니다.</p>
        {field("script", 10)}
        <div className={styles.time}>
          <strong>{drafts.length}장면 · 약 {seconds}초</strong>
          <button type="button" onClick={() => {
            if (copy === recipe.shorts[angle] || window.confirm("이 버전의 대본과 게시 문구를 처음 상태로 되돌릴까요?")) {
              setVersions({ ...versions, [angle]: recipe.shorts[angle] });
              setFeedback("");
            }
          }}>이 버전 초기화</button>
        </div>
        <div className={styles.actions}>
          <button type="button" disabled={!valid} className="studio-primary" onClick={() => onApply(drafts, "footage")}>촬영 영상에 적용 →</button>
          <button type="button" disabled={!valid} className="studio-outline" onClick={() => onApply(drafts, "slides")}>세로 슬라이드로 편집</button>
        </div>
        {!valid && <p role="alert">대본을 1~100장면, 10분 이내로 작성해 주세요.</p>}
        <p>적용하면 편집용 대본이 교체됩니다. 다른 레시피를 선택하거나 탭을 닫기 전에 원고를 저장하세요.</p>
      </div>
      <div className={styles.paper}>
        <div className={styles.title}>
          <h2>유튜브 게시 문구</h2>
          <Link href={`/recipes/${recipe.slug}`} target="_blank" rel="noopener">레시피 확인 ↗</Link>
        </div>
        {field("title", 2)}
        {field("description", 6)}
        {field("hashtags", 2)}
        <div className={styles.actions}>
          <button type="button" className="studio-outline" onClick={() => copyText("설명과 태그", copy.description + "\n\n" + copy.hashtags)}>설명과 태그 복사</button>
          <button type="button" className="studio-primary" onClick={() => onDownload(all, recipe.slug + "-shorts.txt")}>전체 원고 저장 ↓</button>
        </div>
        <p role="status" aria-live="polite">{feedback || "쇼츠 모음 주소를 채널 프로필에 연결해 보세요."}</p>
      </div>
    </section>
  );
}
