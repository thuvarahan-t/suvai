import {
  combineReducers,
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';
import { authApi } from '../features/auth/api';
import { authReducer, clearSession, setSession } from '../features/auth/slice';
import {
  favouritesReducer,
  removeFavourite,
  replaceFavourites,
  toggleFavourite,
} from '../features/favourites/slice';
import { loadFavourites, saveFavourites } from '../features/favourites/storage';
import { recipesApi } from '../features/recipes/api';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [authApi.reducerPath]: authApi.reducer,
  [recipesApi.reducerPath]: recipesApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const listener = createListenerMiddleware<RootState>();

listener.startListening({
  actionCreator: setSession,
  effect: (action, { dispatch }) => {
    dispatch(replaceFavourites(loadFavourites(action.payload.id)));
  },
});

listener.startListening({
  actionCreator: clearSession,
  effect: (_action, { dispatch }) => {
    dispatch(replaceFavourites([]));
    dispatch(authApi.util.resetApiState());
  },
});

listener.startListening({
  matcher: isAnyOf(toggleFavourite, removeFavourite),
  effect: (_action, { getState, getOriginalState }) => {
    const { auth, favourites } = getState();
    if (auth.user && favourites !== getOriginalState().favourites) {
      saveFavourites(auth.user.id, favourites);
    }
  },
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .prepend(listener.middleware)
      .concat(authApi.middleware, recipesApi.middleware),
});

export type AppDispatch = typeof store.dispatch;
