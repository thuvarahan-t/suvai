import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { useToast } from '../../../components/Toast';
import { selectIsFavourite, toggleFavourite } from '../../favourites/slice';
import type { RecipeSummary } from '../model';

export function useRecipeFavourite(recipe: RecipeSummary) {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const saved = useAppSelector(state => selectIsFavourite(state, recipe.id));
  const scale = useSharedValue(1);

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function toggle() {
    dispatch(
      toggleFavourite({
        id: recipe.id,
        title: recipe.title,
        thumbnail: recipe.thumbnail,
        area: recipe.area,
        category: recipe.category,
      }),
    );
    scale.value = withSequence(
      withTiming(1.4, { duration: 95 }),
      withTiming(0.88, { duration: 95 }),
      withTiming(1.08, { duration: 115 }),
      withTiming(1, { duration: 195 }),
    );
    toast(saved ? 'Removed from Favourites' : 'Saved to Favourites');
  }

  return { saved, toggle, heartStyle };
}
