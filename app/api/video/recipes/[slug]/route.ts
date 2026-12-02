import { getRecipe, recipes } from "@/lib/content";
import { recipeFrames } from "@/lib/presentation";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/video/recipes/[slug]">) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return new Response(null, { status: 404 });
  return Response.json({ slug, title: recipe.title, frames: recipeFrames(recipe) });
}
