import { recipeSummaries, toRecipe } from './model';

const sample = {
  idMeal: '123',
  strMeal: 'Lemon pasta',
  strMealThumb: null,
  strArea: null,
  strCountry: 'Italy',
};

test('uses a category and country when the compact API record omits them', () => {
  expect(recipeSummaries({ meals: [sample] }, 'Pasta')).toEqual([
    {
      id: '123',
      title: 'Lemon pasta',
      thumbnail: '',
      area: 'Italy',
      category: 'Pasta',
    },
  ]);
});

test('keeps populated ingredients after gaps and drops standalone step headings', () => {
  const result = toRecipe({
    meals: [
      {
        ...sample,
        strIngredient1: ' ',
        strIngredient2: 'Olive Oil',
        strMeasure2: null,
        strInstructions:
          'STEP 1:\r\n1. Bring water to a boil.\r\n\r\n2) Add the pasta.',
      },
    ],
  });

  expect(result?.ingredients).toEqual([
    {
      name: 'Olive Oil',
      measure: '',
      image: 'https://www.themealdb.com/images/ingredients/olive_oil-small.png',
    },
  ]);
  expect(result?.steps).toEqual(['Bring water to a boil.', 'Add the pasta.']);
  expect(toRecipe({ meals: null })).toBeNull();
});
