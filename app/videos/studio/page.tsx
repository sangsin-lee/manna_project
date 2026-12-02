import type { Metadata } from "next";
import { recipes } from "@/lib/content";
import { recipeFrames } from "@/lib/presentation";
import VideoStudio from "@/components/VideoStudio";
import "./studio.css";

export const metadata: Metadata = {
  title: "영상 제작실",
  description: "식문화와 레시피를 내레이션과 자막이 있는 영상으로 만듭니다.",
  robots: { index: false, follow: false },
};

export default async function VideoStudioPage({ searchParams }: { searchParams: Promise<{ recipe?: string; tool?: string }> }) {
  const { recipe, tool } = await searchParams;
  const selected = recipes.find((item) => item.slug === recipe) ?? recipes[0];
  const options = recipes.map(({ slug, title }) => ({ slug, title }));
  const initialTool = tool === "chatgpt" || tool === "higgsfield" ? tool : undefined;
  return <VideoStudio key={`${selected.slug}-${initialTool ?? ""}`} recipes={options} initialTool={initialTool} initialRecipe={{ slug: selected.slug, title: selected.title, frames: recipeFrames(selected) }} />;
}
