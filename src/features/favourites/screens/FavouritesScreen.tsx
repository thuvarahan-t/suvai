import { useCallback } from 'react';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  AppTabsParamList,
  FavouritesStackParamList,
} from '../../../app/navigation/types';
import { EmptyState } from '../../../components/EmptyState';
import { Icon } from '../../../components/Icon';
import { useToast } from '../../../components/Toast';
import { colors, spacing, typography } from '../../../theme';
import { SwipeRow } from '../components/SwipeRow';
import { removeFavourite, selectFavourites } from '../slice';
import { favouritesLayout } from '../theme';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'SavedRecipes'>;

const entrance = FadeInDown.duration(500)
  .easing(Easing.bezier(0.2, 0.8, 0.2, 1))
  .withInitialValues({ transform: [{ translateY: spacing[16] }] });

export function FavouritesScreen({ navigation }: Props) {
  const favourites = useAppSelector(selectFavourites);
  const dispatch = useAppDispatch();
  const showToast = useToast();
  const insets = useSafeAreaInsets();
  const openRowId = useSharedValue<string | null>(null);
  const count = favourites.length;
  const countLabel = count
    ? `${count} ${count === 1 ? 'saved recipe' : 'saved recipes'}`
    : 'Nothing saved yet';

  useFocusEffect(
    useCallback(() => {
      return () => openRowId.set(null);
    }, [openRowId]),
  );

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Math.max(
            favouritesLayout.headingTop,
            insets.top + spacing[6],
          ),
        },
      ]}
      showsVerticalScrollIndicator={false}
      style={styles.screen}
    >
      <Animated.View entering={entrance}>
        <Text accessibilityRole="header" style={styles.title}>
          Favourites
        </Text>
        <Text style={styles.count}>{countLabel}</Text>
      </Animated.View>
      <View collapsable={false} style={count > 0 && styles.rows}>
        {favourites.map((favourite, index) => (
          <SwipeRow
            key={favourite.id}
            favourite={favourite}
            index={index}
            openRowId={openRowId}
            onOpen={() =>
              navigation.navigate('Details', { mealId: favourite.id })
            }
            onRemove={() => {
              dispatch(removeFavourite(favourite.id));
              showToast('Removed from Favourites');
            }}
          />
        ))}
        {count > 0 && (
          <View style={styles.hint}>
            <Icon
              name="chevrons-left"
              size={favouritesLayout.hintIcon}
              color={colors.muted}
            />
            <Text style={styles.hintText}>Swipe left to remove</Text>
          </View>
        )}
      </View>
      {count === 0 && (
        <EmptyState
          icon="heart"
          title="No favourites yet"
          description="Tap the heart on any recipe to keep it here."
          actionLabel="Browse recipes"
          onAction={() =>
            navigation
              .getParent<BottomTabNavigationProp<AppTabsParamList>>()
              ?.navigate('Discover', { screen: 'Home' })
          }
          style={styles.empty}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  content: {
    paddingBottom: spacing[28],
    paddingHorizontal: spacing[20],
  },
  title: {
    ...typography.largeTitle,
    color: colors.ink,
  },
  count: {
    ...typography.callout,
    color: colors.tertiary,
    fontWeight: typography.body.fontWeight,
    marginTop: spacing[4],
  },
  rows: {
    marginTop: spacing[20],
  },
  hint: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[6],
    justifyContent: 'center',
    paddingTop: spacing[8],
  },
  hintText: {
    ...typography.footnote,
    color: colors.muted,
    fontWeight: typography.body.fontWeight,
  },
  empty: {
    paddingTop: favouritesLayout.emptyTop,
  },
});
