import { createMMKV, type MMKV } from 'react-native-mmkv';
import { z } from 'zod';
import type { Favourite } from './slice';

const favouriteSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  thumbnail: z.string(),
  category: z.string(),
  area: z.string(),
});

let storage: MMKV | undefined;

function getStorage() {
  storage ??= createMMKV({ id: 'suvai.favourites' });
  return storage;
}

function favouritesKey(userId: number) {
  return `user.${userId}`;
}

export function loadFavourites(userId: number): Favourite[] {
  const saved = getStorage().getString(favouritesKey(userId));
  if (!saved) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(saved);
    const entries = z.array(z.unknown()).safeParse(parsed);
    if (!entries.success) {
      return [];
    }

    const favourites = new Map<string, Favourite>();
    for (const entry of entries.data) {
      const favourite = favouriteSchema.safeParse(entry);
      if (favourite.success && !favourites.has(favourite.data.id)) {
        favourites.set(favourite.data.id, favourite.data);
      }
    }
    return [...favourites.values()];
  } catch {
    return [];
  }
}

export function saveFavourites(userId: number, favourites: Favourite[]) {
  getStorage().set(favouritesKey(userId), JSON.stringify(favourites));
}
