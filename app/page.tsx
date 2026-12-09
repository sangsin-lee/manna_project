import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import VisionExperience from "@/components/vision/VisionExperience";
import { siteConfig } from "@/lib/site";

const mannaSans = Noto_Sans_KR({
  variable: "--font-manna-sans",
  display: "swap",
  preload: false,
  fallback: ["Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
});

export const metadata: Metadata = {
  title: { absolute: "만나 프로젝트 — 한 끼의 이야기로, 하나의 세계를" },
  description: "만나의 식탁에서 시작해 상점, 식당, 카페, 숙박, 세계문화 마을로. 청년 이상신이 꿈꾸고 만들어 가는 세계를 3D로 만나보세요.",
  alternates: { canonical: "/" },
  openGraph: { title: "만나 프로젝트 — 한 끼의 이야기로, 하나의 세계를", description: "음식과 문화, 사람을 잇는 다섯 가지 꿈. 만나의 3D 비전 월드를 둘러보세요." },
};

export default function HomePage() {
  return <div className={mannaSans.variable}><VisionExperience youtubeUrl={siteConfig.youtubeUrl} contactEmail={siteConfig.contactEmail || "manna.sangsin@gmail.com"} /></div>;
}
