import { siteConfig } from "./site";

// The channel ID is stable even if the public handle changes.
const mannaChannelId = "UCkTwz0ZWIiw_SWKsJxPb4tA";
const channelIdPattern = /^UC[\w-]{22}$/;

function channelIdFor(url: string) {
  const configured = process.env.YOUTUBE_CHANNEL_ID?.trim() || "";
  if (channelIdPattern.test(configured)) return configured;
  try {
    const { hostname, pathname } = new URL(url);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com"].includes(hostname)) return null;
    const [, prefix, id] = pathname.split("/");
    if (prefix === "channel" && channelIdPattern.test(id ?? "")) return id;
    if (prefix.toLowerCase() === "@mannatablekitchen") return mannaChannelId;
  } catch {
    // A malformed optional channel URL must not prevent the archive from loading.
  }
  return null;
}

export const youtubeChannelId = channelIdFor(siteConfig.youtubeUrl);

function decodeTitle(title: string) {
  const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  return title.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi, (entity, key: string) => {
    if (entities[key]) return entities[key];
    const code = key.startsWith("#x") ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

// A creator can link a new upload explicitly by adding its recipe URL to
// the description. Never use arbitrary links from the feed as destinations.
function descriptionRecipe(entry: string) {
  const description = entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? "";
  const prefix = siteConfig.url + "/recipes/";
  const matches = new Set<string>();
  for (const [url] of description.matchAll(/https?:\/\/[^\s<>"]+/g)) {
    if (!url.startsWith(prefix)) continue;
    const slug = url.slice(prefix.length).match(/^([a-z0-9-]+)\/?(?:[?#.,)&]|$)/)?.[1];
    if (slug) matches.add(slug);
  }
  return matches.size === 1 ? [...matches][0] : undefined;
}

export function parseChannelUploads(feed: string) {
  const uploads = [];
  for (const [entry] of feed.matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([^<]+)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    if (!id || !title || !published || !Number.isFinite(Date.parse(published))) continue;
    // YouTube identifies Shorts via the alternate URL, not the duration.
    const shortId = entry.match(/<link\b[^>]*href="https:\/\/www\.youtube\.com\/shorts\/([\w-]{11})["?]/)?.[1];
    uploads.push({
      id, title: decodeTitle(title), published, isShort: shortId === id,
      linkedRecipe: descriptionRecipe(entry),
    });
  }
  return uploads;
}

export async function getChannelUploads(limit = 6) {
  if (!youtubeChannelId) return [];
  try {
    const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    return parseChannelUploads(await response.text()).slice(0, limit);
  } catch {
    return [];
  }
}
