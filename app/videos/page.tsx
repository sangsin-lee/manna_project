import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import YouTubeUploadsPlayer from "@/components/YouTubeUploadsPlayer";
import history from "@/data/daily-menu-history.json";
import { recipes } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { getChannelUploads, youtubeChannelId } from "@/lib/youtube-feed";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "영상",
  description:
    "요리 과정과 식문화 이야기를 영상으로 기록하는 만나의 식탁 채널을 소개합니다.",
  alternates: {
    canonical: "/videos",
  },
};

const videoFormats = [
  {
    label: "COOKING",
    title: "한 끼로 만나는 나라",
    description:
      "대표 음식 한 가지를 직접 만들며 재료와 조리법, 문화적 배경을 함께 설명합니다.",
  },
  {
    label: "STORY",
    title: "음식은 왜 이렇게 먹게 되었을까?",
    description:
      "차찬텡, 이자카야, 전통시장처럼 음식이 놓이는 공간과 생활방식을 짧게 정리합니다.",
  },
  {
    label: "FIELD NOTE",
    title: "현장에서 만난 식탁",
    description:
      "여행과 시장, 식당에서 발견한 음식과 사람들의 이야기를 기록합니다.",
  },
];

export default async function VideosPage() {
  const uploads = await getChannelUploads();
  const uploadsPlaylist = youtubeChannelId && `UU${youtubeChannelId.slice(2)}`;
  return (
    <main className="min-h-screen bg-[#fffdf9] text-neutral-950">
      <section className="border-b border-stone-200 bg-[#f5f2e9]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.17fr_1fr] lg:gap-16 lg:py-16">
          <div className="min-w-0 self-center">
            <p className="text-xs font-bold tracking-[0.23em] text-[#994721]">MANNA TABLE / YOUTUBE</p>
            <h1 className="mt-5 break-keep text-4xl font-bold leading-tight tracking-tight text-[#213e33] sm:text-5xl">영상으로 만나는<br/>세계의 식탁</h1>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
              <Link href="/shorts" className="rounded-full bg-[#294c34] px-5 py-3 !text-white">쇼츠와 레시피 보기 →</Link>
              <a href={siteConfig.youtubeUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#bdc9b0] bg-white px-5 py-3">유튜브 채널 열기 ↗</a>
            </div>
            <form action="/videos/studio" method="get" className="mt-8 border-t border-[#d7d7ca] pt-5">
              <label htmlFor="film-recipe" className="text-sm font-bold">영상으로 만들 레시피</label>
              <select id="film-recipe" name="recipe" defaultValue={history.daily.at(-1)?.recipeSlug} className="mt-2 w-full rounded-lg border border-stone-300 bg-white p-3">
                {recipes.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
              </select>
              <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
                <button name="tool" value="shorts" className="cursor-pointer rounded-lg bg-[#994721] px-4 py-3 text-white">쇼츠 대본 만들기</button>
                <button name="tool" value="footage" className="cursor-pointer rounded-lg border border-[#bdc9b0] bg-white px-4 py-3">촬영 영상 편집</button>
                <button name="tool" value="ai" className="cursor-pointer px-3 py-3">AI 영상 만들기</button>
              </div>
            </form>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <Link href="/videos/opening" className="group relative flex min-h-[235px] flex-1 items-end overflow-hidden rounded-2xl bg-stone-900">
              <Image unoptimized fill src="/atlas/streets/compact/sweden.webp" alt="" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="relative p-6 text-white"><p className="mb-1 text-xs font-bold text-orange-100">세로 9:16 · 가로 16:9</p>
                <h2 className="text-2xl font-bold tracking-tight">나라별 오프닝 내려받기 →</h2></div>
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/videos/studio" className="rounded-xl bg-[#213e33] p-5 !text-white"><strong>유튜브 제작실 →</strong><span className="mt-2 block text-xs leading-relaxed text-[#edeee6]">대본 · 자막 · 내레이션</span></Link>
              <Link href="/videos/calendar" className="rounded-xl border border-[#d3d4c3] bg-[#fffef9] p-5"><strong>제작 달력 →</strong><span className="mt-2 block text-xs leading-relaxed text-stone-600">기획부터 게시까지</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="channel-videos" className="mx-auto max-w-6xl px-6 pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="channel-videos" className="text-3xl font-black tracking-tight">만나의 식탁 유튜브</h2>
          <a href={siteConfig.youtubeUrl} target="_blank" rel="noreferrer" className="text-sm font-bold underline underline-offset-4">채널에서 모두 보기 ↗</a>
        </div>
        {uploads.length > 0 ? (
          <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {uploads.map((video) => (
              <li key={video.id}>
                <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer" className="group block">
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} alt="" width={320} height={180} unoptimized
                    className="aspect-video w-full rounded-xl bg-stone-100 object-cover"
                  />
                  <h3 className="mt-3 break-keep font-bold group-hover:underline">{video.title}</h3>
                  <time className="mt-1 block text-sm text-stone-600" dateTime={video.published}>{new Date(video.published).toLocaleDateString("ko-KR", {timeZone: "Asia/Seoul"})}</time>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-stone-600">최신 영상은 채널에서 바로 확인할 수 있습니다.</p>
        )}
        {uploadsPlaylist && <div className="mt-6"><YouTubeUploadsPlayer playlist={uploadsPlaylist} /></div>}
      </section>

      <section aria-labelledby="published-videos" className="mx-auto max-w-6xl px-6 pt-16">
        <p className="text-xs font-black tracking-[0.28em] text-[#b9480c]">WATCH MANNA TABLE</p>
        <h2 id="published-videos" className="mt-3 text-3xl font-black tracking-tight">지금 만나는 짧은 식탁 이야기</h2>
        <p className="mt-4 break-keep leading-7 text-neutral-600">떡, 우베, 보울을 소개하는 쇼츠와 릴스를 만나보세요. 아래 영상은 AI로 제작한 콘셉트 영상이며 직접 촬영한 조리 기록과 구분합니다.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { title: "떡 이야기", youtube: "https://www.youtube.com/shorts/-kLj9aEarkM", instagram: "https://www.instagram.com/reel/DfyIXylDPmk/" },
            { title: "우베 이야기", youtube: "https://www.youtube.com/shorts/QITFD3BnFpI", instagram: "https://www.instagram.com/reel/DfyWCp7k5tK/" },
            { title: "보울 이야기", youtube: "https://www.youtube.com/shorts/Ci6i1ryXR5Q", instagram: "https://www.instagram.com/reel/Dfy_w9jDyHQ/" },
          ].map((video) => (
            <article key={video.youtube} className="rounded-3xl border border-[#dfd5c9] bg-white p-7">
              <p className="text-xs font-bold text-neutral-500">SHORTS · REELS · AI 제작</p>
              <h3 className="mt-3 text-xl font-black">{video.title}</h3>
              <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
                <a href={video.youtube} target="_blank" rel="noreferrer" className="underline underline-offset-4">YouTube에서 보기 ↗</a>
                <a href={video.instagram} target="_blank" rel="noreferrer" className="underline underline-offset-4">Instagram에서 보기 ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-black tracking-[0.28em] text-[#b9480c]">
          CONTENT FORMATS
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          영상 콘텐츠 구성
        </h2>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {videoFormats.map((format, index) => (
            <article
              key={format.title}
              className="overflow-hidden rounded-[1.75rem] border border-[#dfd5c9] bg-white shadow-[0_16px_50px_rgba(70,50,25,0.05)]"
            >
              <div className="flex aspect-video items-end bg-gradient-to-br from-[#f0dfcd] via-[#ddc8b2] to-[#bdcdbd] p-6">
                <div>
                  <p className="text-xs font-black tracking-[0.2em] text-neutral-600">
                    EP. {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-3xl font-black text-neutral-900">
                    {format.label}
                  </p>
                </div>
              </div>
              <div className="p-7">
                <h2 className="break-keep text-xl font-black leading-8">
                  {format.title}
                </h2>
                <p className="mt-3 break-keep text-sm leading-7 text-neutral-600">
                  {format.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-[#f6f2ec]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black tracking-[0.28em] text-[#b9480c]">
              START WITH STORIES
            </p>
            <h2 className="mt-3 break-keep text-3xl font-black tracking-tight">
              영상에서 만난 음식의 문화 이야기와 레시피도 함께 읽어보세요.
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/stories"
              className="rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-black !text-white"
            >
              문화 이야기
            </Link>
            <Link
              href="/recipes"
              className="rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-black !text-neutral-950"
            >
              세계 레시피
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
