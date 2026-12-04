import { configureStore } from '@reduxjs/toolkit';
import { recipesApi } from './api';
import { recipeMetadata } from './model';
import { sriLankanRecipeIds } from './regionalRecipes';

const meal = {
  idMeal: '123',
  strMeal: 'Lemon chicken',
  strMealThumb: null,
};

function createStore() {
  return configureStore({
    reducer: { [recipesApi.reducerPath]: recipesApi.reducer },
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(recipesApi.middleware),
    enhancers: getDefaultEnhancers => getDefaultEnhancers({ autoBatch: false }),
  });
}

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

afterEach(() => jest.restoreAllMocks());

test('uses the live country filter and alternates Indian and Sri Lankan feature dishes', async () => {
  const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
    jsonResponse({
      meals: [
        { ...meal, idMeal: '52785', strMeal: 'Dal fry', strCountry: 'India' },
        {
          ...meal,
          idMeal: '52795',
          strMeal: 'Chicken Handi',
          strArea: 'India',
        },
      ],
    }),
  );
  const store = createStore();
  const recipes = await store
    .dispatch(recipesApi.endpoints.getFeaturedRecipes.initiate())
    .unwrap();

  expect(recipes.slice(0, 4)).toEqual([
    expect.objectContaining({
      id: sriLankanRecipeIds.kottuRoti,
      area: 'Sri Lankan',
    }),
    expect.objectContaining({
      id: '52795',
      area: 'Indian',
      category: 'Chicken',
    }),
    expect.objectContaining({
      id: sriLankanRecipeIds.dhalCurry,
      area: 'Sri Lankan',
    }),
    expect.objectContaining({
      id: '52785',
      area: 'Indian',
      category: 'Vegetarian',
    }),
  ]);
  const request = fetch.mock.calls[0][0] as Request;
  expect(new URL(request.url).searchParams.get('a')).toBe('India');
  store.dispatch(recipesApi.util.resetApiState());
});

test('applies category chips and a regional alias to bundled recipes', async () => {
  jest
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async () => jsonResponse({ meals: null }));
  const store = createStore();

  const [vegetarian, seafood] = await Promise.all([
    store
      .dispatch(
        recipesApi.endpoints.searchRecipes.initiate({
          query: 'paRIPPU',
          category: 'Vegetarian',
        }),
      )
      .unwrap(),
    store
      .dispatch(
        recipesApi.endpoints.searchRecipes.initiate({
          query: 'parippu',
          category: 'Seafood',
        }),
      )
      .unwrap(),
  ]);

  expect(vegetarian.map(recipe => recipe.id)).toEqual([
    sriLankanRecipeIds.dhalCurry,
  ]);
  expect(seafood).toEqual([]);
  store.dispatch(recipesApi.util.resetApiState());
});

test('opens a bundled recipe by ID without an API request', async () => {
  const fetch = jest.spyOn(globalThis, 'fetch');
  const store = createStore();
  const recipe = await store
    .dispatch(
      recipesApi.endpoints.getRecipe.initiate(
        sriLankanRecipeIds.fishAmbulThiyal,
      ),
    )
    .unwrap();

  expect(recipe).toMatchObject({
    title: 'Fish Ambul Thiyal',
    ingredients: expect.arrayContaining([
      expect.objectContaining({ name: 'Dried goraka' }),
    ]),
    steps: expect.arrayContaining([expect.stringContaining('63°C')]),
  });
  expect(fetch).not.toHaveBeenCalled();
  store.dispatch(recipesApi.util.resetApiState());
});

test('normalizes search case and intersects the name results with the selected category', async () => {
  const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
    jsonResponse({
      meals: [
        { ...meal, strCategory: 'cHiCkEn' },
        { ...meal, idMeal: '456', strCategory: 'Pasta' },
      ],
    }),
  );
  const store = createStore();
  const search = store.dispatch(
    recipesApi.endpoints.searchRecipes.initiate({
      query: '  LEMON   Chicken ',
      category: 'Chicken',
    }),
  );

  await expect(search.unwrap()).resolves.toEqual([
    expect.objectContaining({ id: '123' }),
  ]);
  expect(fetch).toHaveBeenCalledTimes(1);
  const request = fetch.mock.calls[0][0] as Request;
  expect(new URL(request.url).searchParams.get('s')).toBe('lemon chicken');
  store.dispatch(recipesApi.util.resetApiState());
});

test('returns a fetch error for the retry state and recovers on refetch', async () => {
  jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(
      jsonResponse({ message: 'Service unavailable' }, 503),
    )
    .mockResolvedValueOnce(jsonResponse({ meals: [meal] }));
  const store = createStore();
  const search = store.dispatch(
    recipesApi.endpoints.searchRecipes.initiate({
      query: '',
      category: 'All',
    }),
  );

  await expect(search.unwrap()).rejects.toMatchObject({ status: 503 });
  await expect(search.refetch().unwrap()).resolves.toEqual([
    expect.objectContaining({ id: '123' }),
  ]);
  store.dispatch(recipesApi.util.resetApiState());
});

test('intersects compact ingredient matches with the category list by meal ID', async () => {
  const otherMeal = {
    ...meal,
    idMeal: '456',
    strMeal: 'Lemon and olive oil cake',
  };
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(jsonResponse({ meals: null }))
    .mockResolvedValueOnce(jsonResponse({ meals: [meal, otherMeal] }))
    .mockResolvedValueOnce(jsonResponse({ meals: [otherMeal] }));
  const store = createStore();
  const search = store.dispatch(
    recipesApi.endpoints.searchRecipes.initiate({
      query: 'Olive Oil',
      category: 'Dessert',
    }),
  );

  await expect(search.unwrap()).resolves.toEqual([
    expect.objectContaining({ id: '456', category: 'Dessert' }),
  ]);
  const request = fetch.mock.calls[1][0] as Request;
  expect(new URL(request.url).searchParams.get('i')).toBe('olive_oil');
  store.dispatch(recipesApi.util.resetApiState());
});

test('describes compact ingredient results without fetching each recipe', async () => {
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(jsonResponse({ meals: null }))
    .mockResolvedValueOnce(jsonResponse({ meals: [meal] }));
  const store = createStore();
  const recipes = await store
    .dispatch(
      recipesApi.endpoints.searchRecipes.initiate({
        query: 'Lemon',
        category: 'All',
      }),
    )
    .unwrap();

  expect(recipes.map(recipeMetadata)).toContain('With lemon');
  expect(fetch).toHaveBeenCalledTimes(2);
  store.dispatch(recipesApi.util.resetApiState());
});
