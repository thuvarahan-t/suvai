import {
  ingredientImageUrl,
  normalizeSearch,
  type Ingredient,
  type Recipe,
  type RecipeCategory,
  type RecipeSummary,
} from './model';

export const sriLankanRecipeIds = {
  kottuRoti: 'suvai-sri-lanka-kottu-roti',
  dhalCurry: 'suvai-sri-lanka-dhal-curry',
  hoppers: 'suvai-sri-lanka-coconut-hoppers',
  fishAmbulThiyal: 'suvai-sri-lanka-fish-ambul-thiyal',
} as const;

type IngredientRow = readonly [
  name: string,
  measure: string,
  imageName?: string,
];
type RecipeEntry = {
  id: string;
  title: string;
  category: Exclude<RecipeCategory, 'All'>;
  aliases: readonly string[];
  ingredients: readonly IngredientRow[];
  steps: string[];
};

const sriLankanEntries: RecipeEntry[] = [
  {
    id: sriLankanRecipeIds.kottuRoti,
    title: 'Chicken Kottu Roti',
    category: 'Chicken',
    aliases: ['Kothu roti', 'Koththu rotti', 'Sri Lanka'],
    ingredients: [
      ['Godamba roti', '4 flatbreads'],
      ['Boneless chicken thighs', '300 g', 'chicken thighs'],
      ['Eggs', '2', 'eggs'],
      ['Red onion', '1 small, sliced', 'red onions'],
      ['Carrot', '1, grated', 'carrots'],
      ['Cabbage', '1 cup, shredded', 'cabbage'],
      ['Leek', '1 small, sliced', 'leeks'],
      ['Garlic', '3 cloves, chopped', 'garlic'],
      ['Green chilli', '1, sliced', 'green chilli'],
      ['Curry leaves', '8'],
      ['Sri Lankan curry powder', '2 tsp', 'curry powder'],
      ['Chicken stock', '100 ml', 'chicken stock'],
      ['Neutral oil', '2 tbsp'],
      ['Lime', '½', 'lime'],
      ['Salt', 'To taste', 'salt'],
    ],
    steps: [
      'Cut the roti into short ribbons and dice the chicken. Season the chicken with the curry powder and a pinch of salt.',
      'Heat half the oil in a wide pan. Fry the chicken with the garlic and curry leaves until it reaches 74°C (165°F). Transfer it to a plate.',
      'Heat the remaining oil. Fry the onion, carrot, cabbage, leek and chilli over high heat for 2–3 minutes. Push them to one side, crack the eggs into the pan and scramble until set.',
      'Return the chicken to the pan, then add the roti and stock. Toss and chop the mixture with two spatulas until hot and the roti has absorbed the liquid. Finish with lime and salt.',
    ],
  },
  {
    id: sriLankanRecipeIds.dhalCurry,
    title: 'Sri Lankan Dhal Curry',
    category: 'Vegetarian',
    aliases: ['Parippu', 'Dal', 'Red lentil curry', 'Sri Lanka'],
    ingredients: [
      ['Red lentils', '1 cup', 'red lentils'],
      ['Water', '2 cups', 'water'],
      ['Coconut milk', '¾ cup', 'coconut milk'],
      ['Red onion', '1 small, sliced', 'red onions'],
      ['Garlic', '2 cloves, sliced', 'garlic'],
      ['Turmeric', '½ tsp', 'turmeric'],
      ['Green chilli', '1, split', 'green chilli'],
      ['Curry leaves', '8'],
      ['Black mustard seeds', '½ tsp', 'mustard seeds'],
      ['Dried red chilli', '1, optional'],
      ['Coconut oil', '1 tbsp', 'coconut oil'],
      ['Salt', 'To taste', 'salt'],
    ],
    steps: [
      'Rinse the lentils until the water is nearly clear. Put them in a saucepan with the water, turmeric, green chilli and half the onion.',
      'Simmer gently for 15–20 minutes until the lentils are soft. Stir in the coconut milk and a little salt, then simmer uncovered for 5 minutes.',
      'Heat the coconut oil in a small pan. Add the mustard seeds and let them pop, then fry the curry leaves, dried chilli if using, garlic and remaining onion until golden.',
      'Stir the tempered spices into the dhal and taste for salt. Serve with rice, roti or hoppers.',
    ],
  },
  {
    id: sriLankanRecipeIds.hoppers,
    title: 'Coconut Hoppers',
    category: 'Breakfast',
    aliases: ['Appa', 'Appam', 'Rice pancakes', 'Sri Lanka'],
    ingredients: [
      ['Rice flour', '2 cups'],
      ['Coconut milk', '400 ml', 'coconut milk'],
      ['Warm water', '½ cup', 'water'],
      ['Instant yeast', '1 tsp', 'yeast'],
      ['Sugar', '1 tsp', 'sugar'],
      ['Salt', '½ tsp', 'salt'],
      ['Neutral oil', 'For the pan'],
    ],
    steps: [
      'Whisk the rice flour, yeast, sugar, coconut milk and warm water together until smooth. Cover and let the batter stand until lightly bubbly, about 1–2 hours.',
      'Stir in the salt. The batter should pour easily. Add a spoonful of water if it is too thick to swirl.',
      'Lightly oil a small hopper pan or a round-bottomed wok and heat it over medium heat. Add about ¼ cup of batter and turn the pan so a thin layer climbs the sides.',
      'Cover and cook for 2–3 minutes until the centre sets and the edges turn golden. Loosen the hopper gently. Repeat and serve warm with sambol or curry.',
    ],
  },
  {
    id: sriLankanRecipeIds.fishAmbulThiyal,
    title: 'Fish Ambul Thiyal',
    category: 'Seafood',
    aliases: [
      'Ambulthiyal',
      'Malu ambul thiyal',
      'Sour fish curry',
      'Sri Lanka',
    ],
    ingredients: [
      ['Firm tuna', '500 g, cubed', 'tuna'],
      ['Dried goraka', '5 pieces'],
      ['Black pepper', '1½ tsp, ground', 'black pepper'],
      ['Garlic', '2 cloves', 'garlic'],
      ['Turmeric', '½ tsp', 'turmeric'],
      ['Chilli powder', '½ tsp', 'chilli powder'],
      ['Curry leaves', '8'],
      ['Cinnamon', '1 small stick', 'cinnamon stick'],
      ['Water', '¾ cup, divided', 'water'],
      ['Salt', '¾ tsp', 'salt'],
    ],
    steps: [
      'Soak the goraka in half the warm water until soft. Blend it with its soaking water, the pepper, garlic, turmeric, chilli powder and salt to make a paste.',
      'Coat the tuna with the goraka paste. Put the curry leaves and cinnamon in a wide pan, arrange the tuna in one layer and pour in the remaining water.',
      'Bring to a gentle simmer, then cover and cook over low heat. Uncover and reduce the liquid until the paste clings to the fish. Avoid stirring the cubes so they hold their shape.',
      'Check that the fish reaches 63°C (145°F). Let it rest briefly and serve with steamed rice.',
    ],
  },
];

function toIngredient([name, measure, imageName]: IngredientRow): Ingredient {
  return {
    name,
    measure,
    image: imageName ? ingredientImageUrl(imageName) : '',
  };
}

const sriLankanRecipes = sriLankanEntries.map(
  ({ id, title, category, aliases, ingredients, steps }) => {
    const summary: RecipeSummary = {
      id,
      title,
      category,
      area: 'Sri Lankan',
      thumbnail: '',
    };
    const recipe: Recipe = {
      ...summary,
      ingredients: ingredients.map(toIngredient),
      steps,
    };
    const searchText = normalizeSearch(
      [
        title,
        summary.area,
        category,
        ...aliases,
        ...ingredients.map(([name]) => name),
      ].join(' '),
    );
    return { summary, recipe, searchText };
  },
);

export function searchSriLankanRecipes(
  query: string,
  category: RecipeCategory,
): RecipeSummary[] {
  const terms = normalizeSearch(query).split(' ');
  return sriLankanRecipes
    .filter(
      ({ summary, searchText }) =>
        (category === 'All' || summary.category === category) &&
        terms.every(term => searchText.includes(term)),
    )
    .map(({ summary }) => summary);
}

export function getSriLankanRecipe(id: string): Recipe | undefined {
  return sriLankanRecipes.find(({ summary }) => summary.id === id)?.recipe;
}

const indianShowcase = [
  {
    id: '52795',
    title: 'Chicken Handi',
    area: 'Indian',
    category: 'Chicken',
    thumbnail: 'wyxwsp1486979827.jpg',
  },
  {
    id: '52805',
    title: 'Lamb Biryani',
    area: 'Indian',
    category: 'Lamb',
    thumbnail: 'xrttsx1487339558.jpg',
  },
  {
    id: '52865',
    title: 'Matar Paneer',
    area: 'Indian',
    category: 'Vegetarian',
    thumbnail: 'xxpqsy1511452222.jpg',
  },
  {
    id: '52785',
    title: 'Dal fry',
    area: 'Indian',
    category: 'Vegetarian',
    thumbnail: 'wuxrtu1483564410.jpg',
  },
  {
    id: '52807',
    title: 'Baingan Bharta',
    area: 'Indian',
    category: 'Vegetarian',
    thumbnail: 'urtpqw1487341253.jpg',
  },
] satisfies RecipeSummary[];

function interleaveRecipes(
  first: RecipeSummary[],
  second: RecipeSummary[],
): RecipeSummary[] {
  const recipes: RecipeSummary[] = [];
  const count = Math.max(first.length, second.length);
  for (let index = 0; index < count; index += 1) {
    if (index < first.length) {
      recipes.push(first[index]);
    }
    if (index < second.length) {
      recipes.push(second[index]);
    }
  }
  return recipes;
}

const sriLankanSummaries = sriLankanRecipes.map(({ summary }) => summary);

export const regionalRecipeFallback = interleaveRecipes(
  sriLankanSummaries,
  indianShowcase.map(recipe => ({
    ...recipe,
    thumbnail: `https://www.themealdb.com/images/media/meals/${recipe.thumbnail}`,
  })),
);

export function regionalDiscoverRecipes(
  availableIndianRecipes: RecipeSummary[],
): RecipeSummary[] {
  const byId = new Map<string, RecipeSummary>(
    availableIndianRecipes.map(recipe => [
      recipe.id,
      { ...recipe, area: 'Indian' },
    ]),
  );
  const curatedIndia = indianShowcase.flatMap(({ id, category }) => {
    const recipe = byId.get(id);
    if (!recipe) {
      return [];
    }
    byId.delete(id);
    return { ...recipe, category: recipe.category || category };
  });

  return interleaveRecipes(sriLankanSummaries, [
    ...curatedIndia,
    ...byId.values(),
  ]);
}

export function prioritizeRegionalRecipes(
  sriLankan: RecipeSummary[],
  remote: RecipeSummary[],
): RecipeSummary[] {
  const indian: RecipeSummary[] = [];
  const other: RecipeSummary[] = [];
  for (const recipe of remote) {
    (recipe.area === 'Indian' ? indian : other).push(recipe);
  }
  return [...interleaveRecipes(sriLankan, indian), ...other];
}
