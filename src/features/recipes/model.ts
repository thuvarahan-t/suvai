export const recipeCategories = [
  'All',
  'Beef',
  'Chicken',
  'Dessert',
  'Pasta',
  'Seafood',
  'Vegetarian',
  'Breakfast',
] as const;

export type RecipeCategory = (typeof recipeCategories)[number];

export type RecipeSummary = {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  area: string;
  matchedIngredient?: string;
};

export type Ingredient = {
  name: string;
  measure: string;
  image: string;
};

export type Recipe = RecipeSummary & {
  ingredients: Ingredient[];
  steps: string[];
};

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strCountry?: string | null;
  strInstructions?: string | null;
} & Partial<
  Record<`strIngredient${number}` | `strMeasure${number}`, string | null>
>;

export type MealResponse = { meals: Meal[] | null };

export function normalizeSearch(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function ingredientImageUrl(name: string): string {
  const imageName = encodeURIComponent(
    normalizeSearch(name).replace(/ /g, '_'),
  );
  return `https://www.themealdb.com/images/ingredients/${imageName}-small.png`;
}

export function recipeSummaries(
  response: MealResponse,
  category?: string,
): RecipeSummary[] {
  return (response?.meals ?? []).map(meal => toSummary(meal, category));
}

function toSummary(meal: Meal, category?: string): RecipeSummary {
  const area = meal.strArea?.trim() || meal.strCountry?.trim() || '';

  return {
    id: meal.idMeal,
    title: meal.strMeal.trim(),
    thumbnail: meal.strMealThumb?.trim() ?? '',
    category: meal.strCategory?.trim() || category || '',
    area:
      area === 'India' ? 'Indian' : area === 'Sri Lanka' ? 'Sri Lankan' : area,
  };
}

export function toRecipe(response: MealResponse): Recipe | null {
  const meal = response?.meals?.[0];

  if (!meal) {
    return null;
  }

  const ingredients: Ingredient[] = [];
  for (let index = 1; index <= 20; index += 1) {
    const name = meal[`strIngredient${index}`]?.trim();
    if (name) {
      ingredients.push({
        name,
        measure: meal[`strMeasure${index}`]?.trim() ?? '',
        image: ingredientImageUrl(name),
      });
    }
  }

  return {
    ...toSummary(meal),
    ingredients,
    steps: splitInstructions(meal.strInstructions),
  };
}

function splitInstructions(instructions?: string | null): string[] {
  const lines = (instructions ?? '')
    .split(/\r?\n+/)
    .map(line => line.trim())
    .filter(line => line.length > 0 && !/^(?:step\s*)?\d+[.:)]?$/i.test(line));
  const paragraphs = lines.length === 1 ? splitParagraph(lines[0]) : lines;

  return paragraphs
    .map(line => line.replace(/^(?:step\s*)?\d+[.:)]\s*/i, '').trim())
    .filter(Boolean);
}

function splitParagraph(paragraph: string): string[] {
  const steps: string[] = [];
  const sentences = paragraph
    .replace(/([.!?])\s+(?=[A-Z])/g, '$1\n')
    .split('\n');

  for (const sentence of sentences) {
    const previousIndex = steps.length - 1;
    if (previousIndex >= 0 && steps[previousIndex].length < 120) {
      steps[previousIndex] += ` ${sentence}`;
    } else {
      steps.push(sentence);
    }
  }

  return steps;
}

export function recipeMetadata({
  area,
  category,
  matchedIngredient,
}: RecipeSummary): string {
  const metadata = [area, category].filter(Boolean).join(' · ');
  return metadata || (matchedIngredient ? `With ${matchedIngredient}` : '');
}
