"use client";

import { useEffect, useRef, useState } from "react";
import type { ChannelVideo } from "@/lib/youtube-recipes";
import styles from "./RecipeVideos.module.css";

type Props = { slug: string; initial: ChannelVideo[] };

export default function RecipeVideos({ slug, initial }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [videos, setVideos] = useState(initial);
  const [playing, setPlaying] = useState<ChannelVideo | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    // Keep static pages current without loading any YouTube scripts on visit.
    fetch("/api/videos/recipes", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const items: ChannelVideo[] = await response.json();
        const matches = items.filter((video) => video.recipeSlug === slug && /^[\w-]{11}$/.test(video.id));
        if (matches.length && !controller.signal.aborted) setVideos(matches);
      })
      .catch(() => { /* Retain the pinned links if the index is unavailable. */ });
    return () => controller.abort();
  }, [slug]);

  if (!videos.length) return null;

  function openPlayer() {
    setPlaying(videos.find((video) => !video.isShort) ?? videos[0]);
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" className="manna-button manna-button-outline" aria-haspopup="dialog" onClick={openPlayer}>
        <svg aria-hidden="true" width="18" height="14" viewBox="0 0 18 14">
          <rect width="18" height="14" rx="4" fill="#b33925" />
          <path d="M7 4v6l5-3z" fill="white" />
        </svg>
        유튜브 보기
      </button>
      <dialog className={styles.dialog} ref={dialog} aria-label="레시피 영상" onClose={() => setPlaying(null)}>
        <div className={styles.top}>
          <strong>만나의 식탁 유튜브</strong>
          <button type="button" aria-label="영상 닫기" onClick={() => dialog.current?.close()}>닫기 ×</button>
        </div>
        {playing && (
          <>
            <iframe
              className={playing.isShort ? styles.portrait : styles.wide}
              title={playing.title}
              src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&playsinline=1`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <div className={styles.caption}>
              <span>{playing.title}</span>
              <a href={`https://www.youtube.com/watch?v=${playing.id}`} target="_blank" rel="noopener noreferrer">
                유튜브에서 열기 ↗
              </a>
            </div>
            {videos.length > 1 && (
              <div role="group" aria-label="다른 영상 선택" className={styles.choices}>
                {videos.map((video) => (
                  <button key={video.id} type="button" aria-pressed={playing.id === video.id}
                    onClick={() => setPlaying(video)}>
                    <b>{video.isShort ? "쇼츠" : "본편"}</b> {video.title}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
