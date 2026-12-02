import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Favourite = {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  area: string;
};

const initialState: Favourite[] = [];

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, { payload }: PayloadAction<Favourite>) {
      const existingIndex = state.findIndex(
        favourite => favourite.id === payload.id,
      );
      if (existingIndex === -1) {
        state.unshift(payload);
      } else {
        state.splice(existingIndex, 1);
      }
    },
    removeFavourite(state, { payload: id }: PayloadAction<string>) {
      const existingIndex = state.findIndex(favourite => favourite.id === id);
      if (existingIndex !== -1) {
        state.splice(existingIndex, 1);
      }
    },
    replaceFavourites(_state, { payload }: PayloadAction<Favourite[]>) {
      return payload;
    },
  },
});

type StateWithFavourites = { favourites: Favourite[] };

export const { toggleFavourite, removeFavourite, replaceFavourites } =
  favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
export const selectFavourites = (state: StateWithFavourites) =>
  state.favourites;
export const selectIsFavourite = (state: StateWithFavourites, id: string) =>
  selectFavourites(state).some(favourite => favourite.id === id);
