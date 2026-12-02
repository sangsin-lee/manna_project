import { getCountry, recipeCategoryLabels, type Recipe } from "@/lib/content";
import { getRecipeDesign } from "@/lib/recipe-design";
import RecipeCardView, { type RecipeCardData } from "./RecipeCardView";

export function toRecipeCard(recipe: Recipe): RecipeCardData {
  const { slug, title, visualLabel, summary, cookingTime, servings, difficulty } = recipe;
  return {
    slug, title, visualLabel, summary, cookingTime, servings, difficulty,
    countryName: getCountry(recipe.country)?.nameKo ?? "세계",
    categoryLabel: recipeCategoryLabels[recipe.category],
    design: getRecipeDesign(recipe),
  };
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return <RecipeCardView recipe={toRecipeCard(recipe)} />;
}
