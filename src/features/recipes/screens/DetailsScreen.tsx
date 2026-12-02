import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { DiscoverStackParamList } from '../../../app/navigation/types';
import { Icon } from '../../../components/Icon';
import { Skeleton } from '../../../components/Skeleton';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { useGetRecipeQuery } from '../api';
import { RecipeFavouriteBar } from '../components/RecipeFavouriteBar';
import {
  RecipeSegments,
  type RecipeSegment,
} from '../components/RecipeSegments';
import { getRecipeImageSource } from '../images';
import { recipeMetadata, type Ingredient, type Recipe } from '../model';
import {
  recipeColors,
  recipeLayout,
  recipeMotion,
  recipeType,
} from '../recipeTheme';

type DetailRoute = NativeStackScreenProps<DiscoverStackParamList, 'Details'>;
type DetailsScreenProps = {
  route: DetailRoute['route'];
  navigation: Pick<DetailRoute['navigation'], 'goBack' | 'setOptions'>;
};

const detailEntrance = FadeInDown.duration(450)
  .easing(recipeMotion.ease)
  .withInitialValues({
    transform: [{ translateY: recipeMotion.entranceOffset }],
  });
const introEntrance = FadeInDown.duration(recipeMotion.contentDuration)
  .easing(recipeMotion.ease)
  .delay(100);
const controlEntrance = FadeInDown.duration(recipeMotion.contentDuration)
  .easing(recipeMotion.ease)
  .delay(180);

function RecipeHero({
  source,
  onLoad,
}: {
  source: ImageSourcePropType;
  onLoad: () => void;
}) {
  const scale = useSharedValue<number>(recipeMotion.heroScale);
  const photoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    scale.value = withTiming(1, {
      duration: recipeMotion.heroDuration,
      easing: recipeMotion.ease,
    });
  }, [scale]);

  return (
    <Animated.Image
      source={source}
      onLoad={onLoad}
      style={[styles.heroImage, photoStyle]}
    />
  );
}

function IngredientRows({ ingredients }: { ingredients: Ingredient[] }) {
  return (
    <View style={styles.ingredients}>
      {ingredients.length === 0 && (
        <Text style={styles.emptySection}>No ingredients listed.</Text>
      )}
      {ingredients.map((ingredient, index) => (
        <Animated.View
          entering={FadeInDown.duration(recipeMotion.entranceDuration).delay(
            Math.min(index, 12) * 35,
          )}
          key={`${ingredient.name}-${index}`}
          style={styles.ingredientRow}
        >
          <View style={styles.ingredientTile}>
            {ingredient.image ? (
              <Image
                resizeMode="contain"
                source={{ uri: ingredient.image }}
                style={styles.ingredientImage}
              />
            ) : (
              <Icon
                name="package"
                size={recipeLayout.iconSmall}
                color={colors.tertiary}
              />
            )}
          </View>
          <Text style={styles.ingredientName}>{ingredient.name}</Text>
          {ingredient.measure ? (
            <Text style={styles.ingredientMeasure}>{ingredient.measure}</Text>
          ) : null}
        </Animated.View>
      ))}
    </View>
  );
}

function MethodSteps({ steps }: { steps: string[] }) {
  return (
    <View style={styles.steps}>
      {steps.length === 0 && (
        <Text style={styles.emptySection}>No method listed.</Text>
      )}
      {steps.map((step, index) => (
        <Animated.View
          entering={FadeInDown.duration(recipeMotion.entranceDuration).delay(
            Math.min(index, 10) * 50,
          )}
          key={`${index}-${step}`}
          style={styles.step}
        >
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>{index + 1}</Text>
          </View>
          <Text style={styles.stepText}>{step}</Text>
        </Animated.View>
      ))}
    </View>
  );
}

function RecipeContent({ recipe }: { recipe: Recipe }) {
  const [segment, setSegment] = useState<RecipeSegment>('Ingredients');
  const metadata = recipeMetadata(recipe);
  const ingredientCount = recipe.ingredients.length;
  const stepCount = recipe.steps.length;

  return (
    <>
      <Animated.View entering={introEntrance}>
        {metadata ? <Text style={styles.metadata}>{metadata}</Text> : null}
        <Text accessibilityRole="header" style={styles.title}>
          {recipe.title}
        </Text>
        <Text style={styles.count}>
          {`${ingredientCount} ${
            ingredientCount === 1 ? 'ingredient' : 'ingredients'
          } · ${stepCount} ${stepCount === 1 ? 'step' : 'steps'}`}
        </Text>
      </Animated.View>
      <Animated.View entering={controlEntrance} style={styles.segment}>
        <RecipeSegments value={segment} onChange={setSegment} />
      </Animated.View>
      {segment === 'Ingredients' ? (
        <IngredientRows ingredients={recipe.ingredients} />
      ) : (
        <MethodSteps steps={recipe.steps} />
      )}
    </>
  );
}

function RecipeSkeleton() {
  return (
    <View
      accessible
      accessibilityLabel="Loading recipe"
      accessibilityLiveRegion="polite"
      accessibilityState={{ busy: true }}
      style={styles.loading}
    >
      <Skeleton style={styles.loadingMeta} />
      <Skeleton style={styles.loadingTitle} />
      <Skeleton style={styles.loadingSegment} />
      {[0, 1, 2].map(index => (
        <Skeleton key={index} style={styles.loadingIngredient} />
      ))}
    </View>
  );
}

function RecipeLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.error}>
      <Text accessibilityRole="header" style={styles.errorTitle}>
        {"Couldn't load this recipe"}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        style={styles.retry}
      >
        <Text style={styles.retryLabel}>Try again</Text>
      </Pressable>
    </View>
  );
}

export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { top } = useSafeAreaInsets();
  const [loadedHero, setLoadedHero] = useState<string>();
  const {
    currentData: recipe,
    isFetching,
    isLoading,
    refetch,
  } = useGetRecipeQuery(route.params.mealId);
  const image = recipe ? getRecipeImageSource(recipe) : undefined;
  const statusBarStyle = recipe && recipe.id === loadedHero ? 'light' : 'dark';

  useEffect(() => {
    navigation.setOptions({ statusBarStyle });
  }, [navigation, statusBarStyle]);

  return (
    <Animated.View entering={detailEntrance} style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {recipe && image ? (
            <RecipeHero
              key={recipe.id}
              source={image}
              onLoad={() => setLoadedHero(recipe.id)}
            />
          ) : null}
        </View>
        <View style={styles.sheet}>
          {recipe ? (
            <RecipeContent key={recipe.id} recipe={recipe} />
          ) : isFetching || isLoading ? (
            <RecipeSkeleton />
          ) : (
            <RecipeLoadError onRetry={() => refetch()} />
          )}
        </View>
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={navigation.goBack}
        style={[
          styles.back,
          {
            top:
              Math.max(recipeLayout.heroBackTop, top + spacing[4]) - spacing[2],
          },
        ]}
      >
        <View style={styles.backGlass}>
          <Icon
            name="chevron-left"
            size={recipeLayout.iconBack}
            color={colors.ink}
          />
        </View>
      </Pressable>
      {recipe && <RecipeFavouriteBar recipe={recipe} />}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  hero: {
    backgroundColor: colors.surface,
    height: recipeLayout.heroHeight,
    overflow: 'hidden',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    marginTop: -radii.sheet,
    minHeight: recipeLayout.sheetMinimumHeight,
    paddingBottom: recipeLayout.sheetBottom,
    paddingHorizontal: spacing[22],
    paddingTop: spacing[26],
  },
  metadata: {
    ...typography.footnote,
    color: colors.accentDark,
    fontSize: recipeType.detailMetadataSize,
  },
  title: {
    ...typography.title,
    color: colors.ink,
    ...recipeType.detailTitle,
    marginTop: spacing[6],
  },
  count: {
    ...typography.callout,
    color: colors.tertiary,
    fontWeight: '400',
    marginTop: spacing[8],
  },
  segment: {
    marginTop: spacing[22] - (sizes.touch - recipeLayout.segmentHeight) / 2,
  },
  ingredients: {
    marginTop: spacing[10],
  },
  ingredientRow: {
    alignItems: 'center',
    borderBottomColor: recipeColors.ingredientSeparator,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing[14],
    paddingVertical: spacing[10],
  },
  ingredientTile: {
    alignItems: 'center',
    backgroundColor: recipeColors.ingredientTile,
    borderRadius: recipeLayout.ingredientRadius,
    height: recipeLayout.ingredientTile,
    justifyContent: 'center',
    width: recipeLayout.ingredientTile,
  },
  ingredientImage: {
    height: recipeLayout.ingredientImage,
    width: recipeLayout.ingredientImage,
  },
  ingredientName: {
    ...typography.body,
    color: colors.ink,
    flex: 1,
    fontSize: recipeType.ingredientNameSize,
    fontWeight: '500',
  },
  ingredientMeasure: {
    ...typography.callout,
    color: colors.tertiary,
    fontWeight: '400',
    maxWidth: '45%',
    textAlign: 'right',
  },
  steps: {
    gap: spacing[20],
    marginTop: spacing[20],
  },
  step: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing[14],
  },
  stepBadge: {
    alignItems: 'center',
    backgroundColor: colors.accentTint,
    borderRadius: radii.pill,
    height: spacing[28],
    justifyContent: 'center',
    width: spacing[28],
  },
  stepNumber: {
    ...typography.footnote,
    color: colors.accentTintText,
    fontSize: recipeType.detailMetadataSize,
    fontWeight: '700',
  },
  stepText: {
    ...typography.body,
    color: colors.ink,
    flex: 1,
    ...recipeType.stepText,
    paddingTop: spacing[2],
  },
  emptySection: {
    ...typography.callout,
    color: colors.secondary,
    marginTop: spacing[8],
  },
  back: {
    alignItems: 'center',
    height: sizes.touch,
    justifyContent: 'center',
    left: spacing[14],
    position: 'absolute',
    width: sizes.touch,
  },
  backGlass: {
    alignItems: 'center',
    backgroundColor: recipeColors.glassBack,
    borderRadius: radii.pill,
    height: recipeLayout.avatar,
    justifyContent: 'center',
    width: recipeLayout.avatar,
  },
  loading: {
    gap: spacing[12],
  },
  loadingMeta: {
    borderRadius: spacing[6],
    height: spacing[14],
    width: recipeLayout.detailMetaSkeletonWidth,
  },
  loadingTitle: {
    borderRadius: spacing[8],
    height: spacing[28],
    width: recipeLayout.detailTitleSkeletonWidth,
    maxWidth: '100%',
  },
  loadingSegment: {
    borderRadius: recipeLayout.segmentRadius,
    height: spacing[40],
    marginTop: spacing[14],
  },
  loadingIngredient: {
    borderRadius: recipeLayout.ingredientRadius,
    height: recipeLayout.ingredientTile,
  },
  error: {
    alignItems: 'center',
    gap: spacing[10],
    paddingTop: radii.sheet,
  },
  errorTitle: {
    ...typography.h2,
    color: colors.ink,
    textAlign: 'center',
  },
  retry: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: radii.pill,
    justifyContent: 'center',
    marginTop: spacing[10],
    minHeight: sizes.touch,
    paddingHorizontal: spacing[24],
  },
  retryLabel: {
    ...typography.callout,
    color: colors.white,
    fontWeight: '600',
  },
});
