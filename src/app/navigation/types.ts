import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

export type DiscoverStackParamList = {
  Home: undefined;
  Details: { mealId: string };
};

export type AppTabsParamList = {
  Discover: NavigatorScreenParams<DiscoverStackParamList> | undefined;
  Favourites: undefined;
  Profile: undefined;
};
