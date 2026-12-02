import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

export type DiscoverStackParamList = {
  Home: undefined;
  Details: RecipeDetailParams;
};

export type FavouritesStackParamList = {
  SavedRecipes: undefined;
  Details: RecipeDetailParams;
};

type RecipeDetailParams = { mealId: string };

export type AppTabsParamList = {
  Discover: NavigatorScreenParams<DiscoverStackParamList> | undefined;
  Favourites: NavigatorScreenParams<FavouritesStackParamList> | undefined;
  Profile: undefined;
};
