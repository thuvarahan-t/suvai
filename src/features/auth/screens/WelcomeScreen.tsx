import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  Keyframe,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button } from '../../../components/Button';
import { colors, radii, spacing } from '../../../theme';
import { useGetFeaturedRecipesQuery } from '../../recipes/api';
import { getRecipeImageSource } from '../../recipes/images';
import type { RecipeSummary } from '../../recipes/model';
import { regionalRecipeFallback } from '../../recipes/regionalRecipes';
import { authSize, authTypography, collageFade } from '../authTheme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const collageColumns = [
  { positions: [0, 3, 6], start: 0, end: -60, duration: 14000 },
  { positions: [1, 4, 7], start: -50, end: 10, duration: 16000 },
  { positions: [2, 5, 8], start: 0, end: -60, duration: 18000 },
];

function contentEntrance(delay: number) {
  return new Keyframe({
    from: { opacity: 0, transform: [{ translateY: 22 }, { scale: 0.985 }] },
    to: {
      opacity: 1,
      transform: [{ translateY: 0 }, { scale: 1 }],
      easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    },
  })
    .delay(delay)
    .duration(700);
}

const collageEntrance = FadeIn.duration(500);
const brandEntrance = contentEntrance(100);
const titleEntrance = contentEntrance(180);
const copyEntrance = contentEntrance(260);
const actionsEntrance = contentEntrance(340);

export function WelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { data: featured } = useGetFeaturedRecipesQuery();
  const recipes =
    featured && featured.length >= regionalRecipeFallback.length
      ? featured
      : regionalRecipeFallback;

  return (
    <View style={styles.screen}>
      <Animated.View
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        entering={collageEntrance}
        pointerEvents="none"
        style={styles.collage}
      >
        {collageColumns.map(column => (
          <CollageColumn
            key={column.duration}
            start={column.start}
            end={column.end}
            duration={column.duration}
            recipes={column.positions.map(index => recipes[index])}
          />
        ))}
      </Animated.View>
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundImage:
              height < authSize.shortDisplay
                ? collageFade.short
                : collageFade.regular,
          },
        ]}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: Math.max(insets.top, spacing[56]),
            paddingBottom: Math.max(insets.bottom + spacing[14], spacing[48]),
          },
        ]}
      >
        <Animated.Text entering={brandEntrance} style={styles.brand}>
          Suvai
        </Animated.Text>
        <Animated.Text
          accessibilityRole="header"
          entering={titleEntrance}
          textBreakStrategy="balanced"
          style={styles.title}
        >
          Recipes worth cooking tonight.
        </Animated.Text>
        <Animated.Text entering={copyEntrance} style={styles.description}>
          Explore recipes from India and Sri Lanka, and save your favourites.
        </Animated.Text>
        <Animated.View entering={actionsEntrance} style={styles.actions}>
          <Button
            label="Sign in"
            onPress={() => navigation.navigate('Login')}
          />
          <Button
            label="Create account"
            variant="secondary"
            onPress={() => navigation.navigate('Register')}
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

type CollageColumnProps = {
  recipes: RecipeSummary[];
  start: number;
  end: number;
  duration: number;
};

function CollageColumn({ recipes, start, end, duration }: CollageColumnProps) {
  const offset = useSharedValue(start);

  useEffect(() => {
    offset.set(
      withRepeat(
        withTiming(end, { duration, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(offset);
  }, [duration, end, offset]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.get() }],
  }));

  return (
    <Animated.View style={[styles.column, animatedStyle]}>
      {recipes.map(recipe => (
        <Image
          key={recipe.id}
          source={getRecipeImageSource(recipe, true)}
          resizeMode="cover"
          style={styles.photo}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden', backgroundColor: colors.bg },
  collage: {
    position: 'absolute',
    top: -spacing[20],
    left: -spacing[14],
    right: -spacing[14],
    height: authSize.collageHeight,
    flexDirection: 'row',
    gap: spacing[10],
  },
  column: { flex: 1, gap: spacing[10] },
  photo: {
    width: '100%',
    height: authSize.photoHeight,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing[28],
    gap: spacing[14],
  },
  brand: { ...authTypography.brand, color: colors.accentDark },
  title: { ...authTypography.welcomeTitle, color: colors.ink },
  description: {
    ...authTypography.welcomeDescription,
    color: colors.secondary,
  },
  actions: { gap: spacing[10], marginTop: spacing[14] },
});
