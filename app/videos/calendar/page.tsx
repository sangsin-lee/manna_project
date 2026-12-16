import type { Metadata } from "next";
import ProductionCalendar from "@/components/ProductionCalendar";
import { recipes } from "@/lib/content";

export const metadata: Metadata = {
  title: "콘텐츠 제작 달력",
  robots: { index: false, follow: false },
};

export default async function CalendarPage({ searchParams }: {
  searchParams: Promise<{ recipe?: string }>;
}) {
  const { recipe } = await searchParams;
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date());
  return <ProductionCalendar today={today} initialRecipe={recipe}
    recipes={recipes.map(({ title, slug }) => ({ title, slug }))} />;
}
