import Link from "next/link";
import type { Country } from "@/lib/content";
import CountryScene from "./CountryScene";

export default function CountryStrip({ country }: { country: Country }) {
  return (
    <Link href={`/countries?country=${country.slug}`}
      className="mt-6 grid overflow-hidden rounded-2xl bg-[#18151b] sm:grid-cols-[1.55fr_1fr]">
      <div className="h-40 sm:h-48">
        <CountryScene slug={country.slug} english={country.nameEn} variant="strip" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-[#ffe9c4] sm:flex-col sm:items-start sm:justify-center">
        <strong className="text-lg sm:text-2xl">{country.nameKo}의 식탁</strong>
        <span className="text-sm">식문화와 쿠킹 클래스 →</span>
      </div>
    </Link>
  );
}
