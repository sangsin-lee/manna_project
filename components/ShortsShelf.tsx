"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "@/app/shorts/shorts.module.css";

type Short = {
  id: string;
  title: string;
  date: string;
  recipe: { slug: string; title: string; minutes: number; servings: number } | null;
};

function ShortCard({ clip }: { clip: Short }) {
  const { recipe } = clip;
  const youtube = "https://www.youtube.com/shorts/" + clip.id;
  const recipePath = recipe ? "/recipes/" + recipe.slug : "";
  return (
    <li className={styles.card}>
      <a className={styles.poster} href={youtube} target="_blank" rel="noopener noreferrer"
        aria-label={clip.title + " 유튜브 쇼츠 열기"}>
        <Image unoptimized width={480} height={360} src={`https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg`} alt="" />
        <span aria-hidden="true"><svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M2 1L13 8 2 15Z"/></svg></span>
      </a>
      <div className={styles.info}>
        <p className={styles.meta}>{recipe ? `${recipe.minutes}분 · ${recipe.servings}인분` : clip.date}</p>
        <h3>{recipe ? <Link prefetch={false} href={recipePath}>{recipe.title}</Link> :
          <a href={youtube} target="_blank" rel="noopener noreferrer">{clip.title.replace(/\s*\|\s*만나의 식탁(?:\s*#Shorts)?$/i, "")}</a>}</h3>
        {recipe && <p className={styles.subtitle}>{clip.title.split("|")[0].trim()}</p>}
        {recipe ? (
          <Link className={styles.recipe} href={recipePath + "#ingredients"} prefetch={false}>
            재료와 조리법 <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <a className={styles.watch} href={youtube} target="_blank" rel="noopener noreferrer">쇼츠 보기 ↗</a>
        )}
      </div>
    </li>
  );
}

function normalize(value: string) {
  return value.toLowerCase().replace(/\s+/g, "");
}

export default function ShortsShelf({ shorts, shareUrl }: { shorts: Short[]; shareUrl: string }) {
  const [query, setQuery] = useState("");
  const [copy, setCopy] = useState<"ready" | "done" | "manual">("ready");
  const filtered = shorts.filter(({ title, recipe }) =>
    normalize(title + " " + (recipe?.title ?? "")).includes(normalize(query)),
  );
  const recipes = filtered.filter((clip) => clip.recipe);
  const rest = filtered.filter((clip) => !clip.recipe);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopy("done");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <>
      <header className={styles.head}>
        <div className={styles.byline}>
          <span><i aria-hidden="true" /> MANNA TABLE · SHORTS</span>
          <button type="button" onClick={copyLink} aria-live="polite">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="m9 15 6-6m-4-2 3-3a4.95 4.95 0 0 1 7 7l-3 3M6 10l-3 3a4.95 4.95 0 0 0 7 7l3-3"/>
            </svg>
            {copy === "done" ? "링크 복사 완료" : "링크 복사"}
          </button>
        </div>
        {copy === "manual" && (
          <label className={styles.manual}>이 주소를 복사해 주세요
            <input value={shareUrl} readOnly onFocus={(event) => event.currentTarget.select()} />
          </label>
        )}
        <div className={styles.heading}>
          <div>
            <h1>쇼츠 속 레시피</h1>
            <p>영상에서 본 요리를 골라 재료와 조리 순서를 확인하세요.</p>
          </div>
          <label className={styles.search}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" />
            </svg>
            <input type="search" value={query} aria-label="요리나 영상 제목 검색" placeholder="요리나 영상 제목 검색"
              onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
      </header>
      {recipes.length > 0 && (
        <section className={styles.group} aria-labelledby="linked-recipes">
          <h2 id="linked-recipes">영상 보고 따라 하기 <span>{recipes.length}</span></h2>
          <ul className={styles.grid}>{recipes.map((clip) => <ShortCard key={clip.id} clip={clip} />)}</ul>
        </section>
      )}
      {rest.length > 0 && (
        <section className={styles.group} aria-labelledby="other-shorts">
          <h2 id="other-shorts">영상으로 만나는 식탁 <span>{rest.length}</span></h2>
          <p className={styles.note}>아직 연결된 레시피가 없는 쇼츠예요.</p>
          <ul className={styles.grid}>{rest.map((clip) => <ShortCard key={clip.id} clip={clip} />)}</ul>
        </section>
      )}
      {!filtered.length && (
        <p className={styles.empty} role="status">
          {shorts.length ? "검색한 메뉴를 찾지 못했어요." : "채널에서 최신 쇼츠를 확인해 주세요."}
          {query && <button type="button" onClick={() => setQuery("")}>전체 보기</button>}
        </p>
      )}
    </>
  );
}
