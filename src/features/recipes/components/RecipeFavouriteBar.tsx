import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../../components/Icon';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { useRecipeFavourite } from '../hooks/useRecipeFavourite';
import type { RecipeSummary } from '../model';
import { recipeColors, recipeLayout, recipeMotion } from '../recipeTheme';

const barEntrance = FadeInDown.duration(recipeMotion.contentDuration)
  .easing(recipeMotion.ease)
  .delay(300)
  .withInitialValues({
    transform: [{ translateY: recipeMotion.entranceOffset }],
  });

export function RecipeFavouriteBar({ recipe }: { recipe: RecipeSummary }) {
  const { bottom } = useSafeAreaInsets();
  const { saved, toggle, heartStyle } = useRecipeFavourite(recipe);
  const label = saved ? 'Saved to Favourites' : 'Add to Favourites';

  return (
    <Animated.View
      entering={barEntrance}
      style={[
        styles.bar,
        {
          paddingBottom: Math.max(
            recipeLayout.stickyBottom,
            bottom + spacing[12],
          ),
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={
          saved ? 'Double tap to remove this recipe from Favourites' : undefined
        }
        accessibilityState={{ selected: saved }}
        onPress={toggle}
        style={({ pressed }) => [
          styles.button,
          saved && styles.saved,
          pressed && styles.pressed,
        ]}
      >
        <Animated.View style={heartStyle}>
          <Icon
            name="heart"
            size={recipeLayout.icon}
            color={saved ? colors.accent : colors.white}
          />
        </Animated.View>
        <Text style={[styles.label, saved && styles.savedLabel]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: recipeColors.glassBottom,
    borderTopColor: recipeColors.ingredientSeparator,
    borderTopWidth: StyleSheet.hairlineWidth,
    bottom: 0,
    left: 0,
    paddingHorizontal: sizes.screenPadding,
    paddingTop: spacing[12],
    position: 'absolute',
    right: 0,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: radii.button,
    flexDirection: 'row',
    gap: spacing[10],
    justifyContent: 'center',
    minHeight: sizes.buttonHeight,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
  },
  saved: {
    backgroundColor: colors.accentTint,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  label: {
    ...typography.body,
    color: colors.white,
    flexShrink: 1,
    fontWeight: '600',
    textAlign: 'center',
  },
  savedLabel: {
    color: colors.accentTintText,
  },
});
