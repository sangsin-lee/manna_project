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

export async function getChannelUploads() {
  if (!youtubeChannelId) return [];
  try {
    const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    const feed = await response.text();
    const uploads = [];
    // Read only the three fixed Atom fields we display. Build links from validated IDs.
    for (const [entry] of feed.matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
      const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([^<]+)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
      if (id && title && published && Number.isFinite(Date.parse(published))) {
        uploads.push({ id, title: decodeTitle(title), published });
      }
      if (uploads.length === 6) break;
    }
    return uploads;
  } catch {
    return [];
  }
}
