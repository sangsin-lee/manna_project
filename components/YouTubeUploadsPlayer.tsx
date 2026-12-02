"use client";

import { useState } from "react";

export default function YouTubeUploadsPlayer({ playlist }: { playlist: string }) {
  const [playing, setPlaying] = useState(false);
  if (!playing) {
    return (
      <button type="button" onClick={() => setPlaying(true)} className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-bold">
        채널 영상 여기서 재생
      </button>
    );
  }
  return (
    <iframe
      title="만나의 식탁 유튜브 재생목록"
      className="aspect-video w-full max-w-3xl rounded-xl border-0"
      src={`https://www.youtube-nocookie.com/embed/videoseries?list=${playlist}&autoplay=1`}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}
