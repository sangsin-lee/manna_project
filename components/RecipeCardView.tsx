import Link from "next/link";
import type { Recipe } from "@/lib/content";
import { recipeDesignStyle, type RecipeDesign } from "@/lib/recipe-design";
import RecipeArtwork from "./RecipeArtwork";

export type RecipeCardData = Pick<Recipe, "slug" | "title" | "visualLabel" | "summary" | "cookingTime" | "servings" | "difficulty"> & {
  countryName: string;
  categoryLabel: string;
  design: RecipeDesign;
};

export default function RecipeCardView({ recipe }: { recipe: RecipeCardData }) {
  const { design } = recipe;
  return (
    <article className="journal-card" style={recipeDesignStyle(design)}>
      <Link href={`/recipes/${recipe.slug}`} aria-label={`${recipe.title} 레시피 보기`}>
        <div className="journal-card-top"><span>{recipe.countryName} / {recipe.categoryLabel}</span><span>RECIPE ↗</span></div>
        <RecipeArtwork design={design} label={recipe.visualLabel} compact />
        <h3>{recipe.title}</h3>
        <p className="journal-card-summary">{recipe.summary}</p>
        <div className="journal-card-meta"><span>{recipe.cookingTime}분</span><span>{recipe.servings}인분</span><span>{recipe.difficulty}</span><span>레시피 보기 ↗</span></div>
      </Link>
    </article>
  );
}
