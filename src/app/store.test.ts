import {
  clearSession,
  setSession,
  type AuthUser,
} from '../features/auth/slice';
import {
  removeFavourite,
  selectFavourites,
  toggleFavourite,
  type Favourite,
} from '../features/favourites/slice';
import { store } from './store';

jest.mock('react-native-keychain', () => ({}));
jest.mock('react-native-mmkv', () => {
  const entries = new Map<string, string>();
  return {
    createMMKV: () => ({
      getString: (key: string) => entries.get(key),
      set: (key: string, value: string) => entries.set(key, value),
    }),
  };
});

const firstUser: AuthUser = {
  id: 101,
  username: 'first-user',
  firstName: 'First',
  lastName: 'User',
  email: 'first@example.com',
  image: '',
};

const secondUser: AuthUser = {
  ...firstUser,
  id: 102,
  username: 'second-user',
  firstName: 'Second',
  email: 'second@example.com',
};

const dhal: Favourite = {
  id: 'sri-lankan-dhal-curry',
  title: 'Sri Lankan Dhal Curry',
  thumbnail: '',
  category: 'Vegetarian',
  area: 'Sri Lankan',
};

const hoppers: Favourite = { ...dhal, id: 'hoppers', title: 'Coconut Hoppers' };

afterEach(() => {
  store.dispatch(clearSession());
});

it('keeps favourites isolated across login, logout, and removal', () => {
  store.dispatch(setSession(firstUser));
  store.dispatch(toggleFavourite(dhal));
  store.dispatch(clearSession());
  expect(selectFavourites(store.getState())).toEqual([]);

  store.dispatch(setSession(secondUser));
  expect(selectFavourites(store.getState())).toEqual([]);
  store.dispatch(toggleFavourite(hoppers));
  store.dispatch(clearSession());

  store.dispatch(setSession(firstUser));
  expect(selectFavourites(store.getState())).toEqual([dhal]);
  store.dispatch(removeFavourite(dhal.id));
  store.dispatch(clearSession());

  store.dispatch(setSession(secondUser));
  expect(selectFavourites(store.getState())).toEqual([hoppers]);
  store.dispatch(clearSession());

  store.dispatch(setSession(firstUser));
  expect(selectFavourites(store.getState())).toEqual([]);
});
