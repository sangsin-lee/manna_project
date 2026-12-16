import { getRecipe, recipes } from "./content";
import { getChannelUploads } from "./youtube-feed";

export type ChannelVideo = {
  id: string;
  title: string;
  published: string;
  isShort: boolean;
  recipeSlug?: string;
};

// Keep verified pairs available after they leave YouTube's recent Atom feed.
// To pin another pair, use the public video ID and the site's exact recipe slug.
export const pinnedVideos: ChannelVideo[] = [
  {
    id: "S-Amx8KgNGk", title: "차돌 다 굽고 왜 꺼낼까요? | 차돌박이 숙주볶음",
    published: "2026-12-07T05:10:15Z", isShort: true, recipeSlug: "japanese-beef-bean-sprout-stir-fry",
  },
  {
    id: "eBXWtpyXfsM", title: "차돌 굽던 팬에, 숙주 한 줌 | 차돌박이 숙주볶음 · 만나의 식탁",
    published: "2026-12-07T05:08:34Z", isShort: false, recipeSlug: "japanese-beef-bean-sprout-stir-fry",
  },
  {
    id: "zxp460-LJ3M", title: "팟타이 먹으러 달걀을 들고? | 만나의 식탁 #Shorts",
    published: "2026-12-05T11:28:21Z", isShort: true, recipeSlug: "thai-pad-thai",
  },
  {
    id: "PIxXApuk0kM", title: "밤 열한 시, 새우 팟타이 | 만나의 식탁",
    published: "2026-12-05T11:26:26Z", isShort: false, recipeSlug: "thai-pad-thai",
  },
  {
    id: "TvQIdWQWjrM", title: "옛 순대 속에 두부와 김치? | 만나의 식탁 #Shorts",
    published: "2026-12-04T10:53:00Z", isShort: true, recipeSlug: "korean-sundae-bokkeum",
  },
  {
    id: "YNeZTEnCemc", title: "순대 한 줄이면 저녁이 될까요? | 집에서 만드는 순대볶음 · 만나의 식탁",
    published: "2026-12-04T10:52:01Z", isShort: false, recipeSlug: "korean-sundae-bokkeum",
  },
];

const aliases: Record<string, string[]> = {
  "thai-pad-thai": ["팟타이"],
  "korean-sundae-bokkeum": ["순대볶음"],
};

function normalize(title: string) {
  return title.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
}

const recipeNames = recipes.map(({ slug, title }) => ({
  slug,
  names: [title, ...(aliases[slug] ?? [])].map(normalize).filter((name) => name.length >= 3),
}));

// Only match one unambiguous dish name. An ingredient or a country is
// insufficient, and a direct recipe link takes priority over the title.
export function matchRecipe(title: string, linkedRecipe?: string) {
  if (linkedRecipe) return getRecipe(linkedRecipe)?.slug;
  const normalized = normalize(title);
  const matches = recipeNames.filter(({ names }) => names.some((name) => normalized.includes(name)));
  return matches.length === 1 ? matches[0].slug : undefined;
}

export async function getRecipeChannel() {
  const latest = await getChannelUploads(15);
  const videos = new Map(pinnedVideos.map((video) => [video.id, video]));
  for (const { id, title, isShort, published, linkedRecipe } of latest) {
    const recipeSlug = videos.get(id)?.recipeSlug ?? matchRecipe(title, linkedRecipe);
    videos.set(id, { id, title, isShort, published, recipeSlug });
  }
  return [...videos.values()].sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}
