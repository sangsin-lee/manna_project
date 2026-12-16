import type { Metadata } from "next";
import Link from "next/link";
import ShortsShelf from "@/components/ShortsShelf";
import { getRecipe } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { getRecipeChannel } from "@/lib/youtube-recipes";
import styles from "./shorts.module.css";

export const revalidate = 1800;

const title = "쇼츠 속 레시피";
const description = "만나의 식탁 유튜브 쇼츠에서 본 요리의 재료와 조리 순서를 찾아보세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shorts" },
  openGraph: { title, description, url: "/shorts", siteName: siteConfig.name },
};

export default async function ShortsPage() {
  const videos = await getRecipeChannel();
  const shorts = videos.filter((video) => video.isShort).map((video) => {
    const recipe = video.recipeSlug ? getRecipe(video.recipeSlug) : undefined;
    return {
      id: video.id,
      title: video.title,
      date: new Date(video.published).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" }),
      recipe: recipe ? {
        slug: recipe.slug, title: recipe.title, servings: recipe.servings, minutes: recipe.cookingTime,
      } : null,
    };
  });
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <ShortsShelf shorts={shorts} shareUrl={siteConfig.url + "/shorts"} />
        <nav className={styles.more} aria-label="더 둘러보기">
          <Link href="/recipes">전체 레시피 →</Link>
          <Link href="/videos">영상 모음 →</Link>
          <a href={siteConfig.youtubeUrl} target="_blank" rel="noopener noreferrer">유튜브 채널 ↗</a>
        </nav>
      </div>
    </main>
  );
}
