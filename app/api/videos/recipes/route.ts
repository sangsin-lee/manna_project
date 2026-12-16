import { getRecipeChannel } from "@/lib/youtube-recipes";

// One cached index for all recipe pages, independent of static page generation.
export const dynamic = "force-static";
export const revalidate = 1800;

export async function GET() {
  const videos = await getRecipeChannel();
  return Response.json(videos.filter((video) => video.recipeSlug));
}
