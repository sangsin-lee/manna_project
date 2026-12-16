import type { Metadata } from "next";
import CountryOpening from "@/components/CountryOpening";
import { tableEntries } from "@/lib/atlas";

export const metadata: Metadata = {
  title: "나라별 식탁 오프닝",
  description: "밤거리와 대표 요리가 펼쳐지는 오프닝을 쇼츠용 세로 영상이나 가로 영상으로 저장합니다.",
  robots: { index: false, follow: false },
};

export default async function OpeningPage({ searchParams }: {
  searchParams: Promise<{ country?: string; format?: string }>;
}) {
  const { country, format } = await searchParams;
  const countries = tableEntries
    .map(({ slug, name, english, dish }) => ({ slug, name, english, dish }))
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
  const selected = countries.find((item) => item.slug === country) ??
    countries.find((item) => item.slug === "sweden") ?? countries[0];
  return (
    <CountryOpening key={`${selected.slug}-${format}`} countries={countries} initialCountry={selected}
      initialFormat={format === "landscape" ? "landscape" : "portrait"} />
  );
}
