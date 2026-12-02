import type { ImageSourcePropType } from 'react-native';
import type { RecipeSummary } from './model';
import { sriLankanRecipeIds } from './regionalRecipes';

const bundledPhotos: Partial<Record<string, ImageSourcePropType>> = {
  [sriLankanRecipeIds.kottuRoti]: require('./assets/kottu-roti.jpg'),
  [sriLankanRecipeIds.dhalCurry]: require('./assets/dhal-curry.jpg'),
  [sriLankanRecipeIds.hoppers]: require('./assets/coconut-hoppers.jpg'),
  [sriLankanRecipeIds.fishAmbulThiyal]: require('./assets/fish-ambul-thiyal.jpg'),
};

export function getRecipeImageSource(
  { id, thumbnail }: Pick<RecipeSummary, 'id' | 'thumbnail'>,
  preview = false,
): ImageSourcePropType | undefined {
  if (bundledPhotos[id]) {
    return bundledPhotos[id];
  }

  return thumbnail
    ? { uri: preview ? `${thumbnail}/preview` : thumbnail }
    : undefined;
}
