import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  normalizeSearch,
  recipeSummaries,
  toRecipe,
  type MealResponse,
  type Recipe,
  type RecipeCategory,
  type RecipeSummary,
} from './model';

type SearchRecipesArgs = {
  query: string;
  category: RecipeCategory;
};

export const recipesApi = createApi({
  reducerPath: 'recipesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://www.themealdb.com/api/json/v1/1/',
    timeout: 12000,
  }),
  endpoints: builder => ({
    searchRecipes: builder.query<RecipeSummary[], SearchRecipesArgs>({
      async queryFn(args, _api, _extraOptions, request) {
        const query = normalizeSearch(args.query);
        const { category } = args;
        const usesCategory = category !== 'All';

        if (!query && usesCategory) {
          const result = await request({
            url: 'filter.php',
            params: { c: category },
          });
          if (result.error) {
            return { error: result.error };
          }
          return {
            data: recipeSummaries(result.data as MealResponse, category),
          };
        }

        const byName = await request({
          url: 'search.php',
          params: { s: query },
        });
        if (byName.error) {
          return { error: byName.error };
        }

        const selectedCategory = category.toLowerCase();
        const matches = recipeSummaries(byName.data as MealResponse).filter(
          recipe =>
            !usesCategory || recipe.category.toLowerCase() === selectedCategory,
        );
        if (!query || matches.length > 0) {
          return { data: matches };
        }

        // The name endpoint returns complete meals. Main-ingredient rows lack
        // a category, so use the category endpoint to intersect IDs when needed.
        const ingredient = query.replace(/ /g, '_');
        const byIngredient = await request({
          url: 'filter.php',
          params: { i: ingredient },
        });
        if (byIngredient.error) {
          return { error: byIngredient.error };
        }

        const ingredients = recipeSummaries(
          byIngredient.data as MealResponse,
          usesCategory ? category : undefined,
        );
        if (!usesCategory || ingredients.length === 0) {
          return { data: ingredients };
        }

        const byCategory = await request({
          url: 'filter.php',
          params: { c: category },
        });
        if (byCategory.error) {
          return { error: byCategory.error };
        }

        const categoryIds = new Set(
          recipeSummaries(byCategory.data as MealResponse).map(
            recipe => recipe.id,
          ),
        );
        return {
          data: ingredients.filter(recipe => categoryIds.has(recipe.id)),
        };
      },
    }),
    getRecipe: builder.query<Recipe | null, string>({
      query: mealId => ({ url: 'lookup.php', params: { i: mealId } }),
      transformResponse: response => toRecipe(response as MealResponse),
    }),
  }),
});

export const { useSearchRecipesQuery, useGetRecipeQuery } = recipesApi;
