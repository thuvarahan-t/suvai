import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Icon } from '../../../components/Icon';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { useRecipeFavourite } from '../hooks/useRecipeFavourite';
import { getRecipeImageSource } from '../images';
import { recipeMetadata, type RecipeSummary } from '../model';
import {
  recipeColors,
  recipeLayout,
  recipeMotion,
  recipeType,
} from '../recipeTheme';

type RecipeCardProps = {
  recipe: RecipeSummary;
  index: number;
  onOpen: () => void;
};

export function RecipeCard({ recipe, index, onOpen }: RecipeCardProps) {
  const { saved, toggle, heartStyle } = useRecipeFavourite(recipe);
  const metadata = recipeMetadata(recipe) || 'Ingredients and method';
  const image = getRecipeImageSource(recipe);

  return (
    <Animated.View
      entering={FadeInDown.duration(recipeMotion.contentDuration)
        .easing(recipeMotion.ease)
        .withInitialValues({
          transform: [{ translateY: recipeMotion.entranceOffset }],
        })
        .delay(Math.min(index, 6) * recipeMotion.itemDelay)}
    >
      <Pressable
        accessibilityLabel={recipe.title}
        accessibilityRole="button"
        accessibilityHint={metadata}
        onPress={onOpen}
        style={({ pressed }) => pressed && styles.cardPressed}
      >
        <View style={styles.photo}>
          {image ? (
            <Image style={styles.image} source={image} />
          ) : (
            <Icon
              name="image"
              size={recipeLayout.bareIcon}
              color={colors.tertiary}
            />
          )}
        </View>
        <View style={styles.caption}>
          <Text style={styles.metadata}>{metadata}</Text>
          <Text style={styles.title}>{recipe.title}</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityLabel={
          saved
            ? `Remove ${recipe.title} from Favourites`
            : `Save ${recipe.title} to Favourites`
        }
        accessibilityRole="button"
        accessibilityState={{ selected: saved }}
        onPress={toggle}
        style={styles.heart}
      >
        <View style={styles.glass}>
          <Animated.View style={heartStyle}>
            <Icon
              name="heart"
              size={recipeLayout.icon}
              color={saved ? colors.accent : colors.ink}
            />
          </Animated.View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardPressed: {
    transform: [{ scale: 0.98 }],
  },
  photo: {
    alignItems: 'center',
    aspectRatio: recipeLayout.cardRatio,
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  caption: {
    gap: spacing[3],
    paddingHorizontal: spacing[4],
    paddingTop: spacing[12],
  },
  metadata: {
    ...typography.footnote,
    color: colors.tertiary,
    letterSpacing: recipeType.cardMetadataTracking,
  },
  title: {
    ...typography.h3,
    color: colors.ink,
    lineHeight: spacing[24],
  },
  heart: {
    alignItems: 'center',
    height: sizes.touch,
    justifyContent: 'center',
    position: 'absolute',
    right: spacing[10],
    top: spacing[10],
    width: sizes.touch,
    zIndex: 1,
  },
  glass: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: recipeColors.glassHeart,
    borderRadius: radii.pill,
    height: recipeLayout.avatar,
    width: recipeLayout.avatar,
  },
});
