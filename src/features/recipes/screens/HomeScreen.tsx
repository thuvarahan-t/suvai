import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '../../../app/hooks';
import type {
  AppTabsParamList,
  DiscoverStackParamList,
} from '../../../app/navigation/types';
import { Button } from '../../../components/Button';
import { EmptyState } from '../../../components/EmptyState';
import { ErrorState } from '../../../components/ErrorState';
import { Icon } from '../../../components/Icon';
import { Skeleton } from '../../../components/Skeleton';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { getUserAvatarSource } from '../../auth/avatar';
import { useGetFeaturedRecipesQuery, useSearchRecipesQuery } from '../api';
import { CategoryChips } from '../components/CategoryChips';
import { RecipeCard } from '../components/RecipeCard';
import { SearchBar } from '../components/SearchBar';
import { useDebounce } from '../hooks/useDebounce';
import {
  normalizeSearch,
  type RecipeCategory,
  type RecipeSummary,
} from '../model';
import { recipeLayout, recipeMotion, recipeType } from '../recipeTheme';
import {
  regionalRecipeFallback,
  searchSriLankanRecipes,
} from '../regionalRecipes';

type HomeScreenProps = NativeStackScreenProps<DiscoverStackParamList, 'Home'>;

const noRecipes: RecipeSummary[] = [];
const homeEntrance = FadeInDown.duration(recipeMotion.entranceDuration)
  .easing(recipeMotion.ease)
  .withInitialValues({
    transform: [{ translateY: recipeMotion.entranceOffset }],
  });

function getGreeting(firstName?: string) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return firstName ? `${greeting}, ${firstName}` : greeting;
}

function RecipeListSkeleton() {
  return (
    <View
      style={styles.loading}
      accessible
      accessibilityLabel="Loading recipes"
      accessibilityLiveRegion="polite"
      accessibilityState={{ busy: true }}
    >
      <Skeleton style={styles.loadingHeading} />
      {[0, 1, 2].map(item => (
        <View key={item} style={styles.loadingCard}>
          <Skeleton style={styles.loadingPhoto} />
          <Skeleton style={styles.loadingMeta} />
          <Skeleton style={styles.loadingTitle} />
        </View>
      ))}
    </View>
  );
}

function RecipeSpacing() {
  return <View style={styles.cardSpacing} />;
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<RecipeCategory>('All');
  const [refreshing, setRefreshing] = useState(false);
  const [failedAvatarId, setFailedAvatarId] = useState<number>();
  const { top } = useSafeAreaInsets();
  const user = useAppSelector(state => state.auth.user);
  const avatar =
    user?.id === failedAvatarId ? undefined : getUserAvatarSource(user);
  const term = query.trim();
  const normalizedTerm = normalizeSearch(term);
  const effectiveQuery = useDebounce(normalizedTerm);
  const featuredMode = !effectiveQuery && category === 'All';
  const featured = useGetFeaturedRecipesQuery(undefined, {
    skip: !featuredMode,
  });
  const search = useSearchRecipesQuery(
    { query: effectiveQuery, category },
    { skip: featuredMode },
  );
  const recipeQuery = featuredMode ? featured : search;
  const pending = normalizedTerm !== effectiveQuery;
  const searching =
    pending || (Boolean(term) && recipeQuery.isFetching && !refreshing);
  const localFallback = recipeQuery.isError
    ? featuredMode
      ? regionalRecipeFallback
      : searchSriLankanRecipes(effectiveQuery, category)
    : noRecipes;
  const recipes =
    recipeQuery.currentData ??
    (searching ? recipeQuery.data : undefined) ??
    localFallback;
  const sectionTitle = term
    ? 'Results'
    : category === 'All'
    ? 'India & Sri Lanka'
    : category;
  const resultCount = `${recipes.length} ${
    recipes.length === 1 ? 'recipe' : 'recipes'
  }`;
  const emptyTitle = term
    ? `No recipes for “${term}”${category === 'All' ? '' : ` in ${category}`}`
    : `Nothing in ${category} yet`;

  function clearFilters() {
    setQuery('');
    setCategory('All');
  }

  async function refresh() {
    setRefreshing(true);
    try {
      await recipeQuery.refetch();
    } finally {
      setRefreshing(false);
    }
  }

  const header = (
    <>
      <View style={styles.heading}>
        <View style={styles.headingCopy}>
          <Text style={styles.greeting}>{getGreeting(user?.firstName)}</Text>
          <Text accessibilityRole="header" style={styles.title}>
            {"What's cooking today?"}
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Open profile"
          accessibilityRole="button"
          onPress={() =>
            navigation
              .getParent<BottomTabNavigationProp<AppTabsParamList>>()
              ?.navigate('Profile')
          }
          style={styles.avatarTarget}
        >
          <View style={styles.avatar}>
            {avatar ? (
              <Image
                source={avatar}
                style={styles.image}
                onError={() => setFailedAvatarId(user?.id)}
              />
            ) : (
              <Icon
                name="user"
                size={recipeLayout.icon}
                color={colors.tertiary}
              />
            )}
          </View>
        </Pressable>
      </View>
      <SearchBar
        query={query}
        searching={searching}
        onChange={setQuery}
        onClear={() => setQuery('')}
      />
      <CategoryChips selected={category} onChange={setCategory} />
      {recipes.length > 0 && recipeQuery.isError && !pending && (
        <View style={styles.partialError}>
          <Text
            accessibilityLiveRegion="polite"
            style={styles.partialErrorText}
          >
            {featuredMode
              ? "Couldn't load the latest Indian recipes."
              : "Couldn't load all recipes."}
          </Text>
          <Button
            label="Try again"
            onPress={() => recipeQuery.refetch()}
            variant="secondary"
            compact
          />
        </View>
      )}
      {recipes.length > 0 && (
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            {sectionTitle}
          </Text>
          <Text accessibilityLiveRegion="polite" style={styles.sectionCount}>
            {resultCount}
          </Text>
        </View>
      )}
    </>
  );

  let emptyView;
  if (recipeQuery.isError && !pending) {
    emptyView = (
      <View style={styles.error}>
        <ErrorState
          title="Couldn't load recipes"
          description="Check your connection and try again."
          onRetry={() => recipeQuery.refetch()}
        />
      </View>
    );
  } else if (recipeQuery.isLoading || recipeQuery.isFetching || pending) {
    emptyView = <RecipeListSkeleton />;
  } else {
    emptyView = (
      <View style={styles.empty}>
        <EmptyState
          icon="search"
          title={emptyTitle}
          description="Try another keyword or clear your filters."
          actionLabel="Clear filters"
          tone="neutral"
          actionVariant="secondary"
          onAction={clearFilters}
        />
      </View>
    );
  }

  return (
    <Animated.View entering={homeEntrance} style={styles.screen}>
      <FlatList
        data={recipes}
        keyExtractor={recipe => recipe.id}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: Math.max(recipeLayout.minimumTop, top + spacing[6]) },
        ]}
        ListHeaderComponent={header}
        ListEmptyComponent={emptyView}
        ItemSeparatorComponent={RecipeSpacing}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
        renderItem={({ item, index }) => (
          <View style={[styles.item, searching && styles.pending]}>
            <RecipeCard
              recipe={item}
              index={index}
              onOpen={() => navigation.navigate('Details', { mealId: item.id })}
            />
          </View>
        )}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: spacing[28],
  },
  heading: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: spacing[12],
    justifyContent: 'space-between',
    paddingHorizontal: sizes.screenPadding,
    paddingTop: spacing[6],
  },
  headingCopy: {
    flex: 1,
    gap: spacing[2],
  },
  greeting: {
    ...typography.callout,
    color: colors.secondary,
  },
  title: {
    ...typography.title,
    color: colors.ink,
    lineHeight: recipeType.discoverLineHeight,
  },
  avatarTarget: {
    alignItems: 'center',
    height: sizes.touch,
    justifyContent: 'center',
    marginRight: -spacing[2],
    width: sizes.touch,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    height: recipeLayout.avatar,
    justifyContent: 'center',
    overflow: 'hidden',
    width: recipeLayout.avatar,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  section: {
    alignItems: 'baseline',
    flexDirection: 'row',
    gap: spacing[12],
    justifyContent: 'space-between',
    paddingBottom: spacing[12],
    paddingHorizontal: sizes.screenPadding,
    paddingTop: spacing[24],
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
    flexShrink: 1,
  },
  sectionCount: {
    ...typography.callout,
    color: colors.tertiary,
    fontWeight: '400',
  },
  partialError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    marginHorizontal: sizes.screenPadding,
    marginTop: spacing[12],
  },
  partialErrorText: {
    ...typography.callout,
    flex: 1,
    color: colors.secondary,
  },
  item: {
    marginHorizontal: sizes.screenPadding,
  },
  pending: {
    opacity: 0.45,
  },
  cardSpacing: {
    height: spacing[24],
  },
  loading: {
    gap: spacing[24],
    paddingHorizontal: sizes.screenPadding,
    paddingTop: spacing[24],
  },
  loadingHeading: {
    width: recipeLayout.listHeadingSkeletonWidth,
    height: spacing[22],
    borderRadius: spacing[8],
  },
  loadingCard: {
    gap: spacing[10],
  },
  loadingPhoto: {
    aspectRatio: recipeLayout.cardRatio,
    borderRadius: radii.card,
  },
  loadingMeta: {
    width: recipeLayout.listMetaSkeletonWidth,
    height: spacing[12],
    borderRadius: spacing[6],
  },
  loadingTitle: {
    width: recipeLayout.listTitleSkeletonWidth,
    height: spacing[16],
    borderRadius: spacing[6],
  },
  error: {
    paddingHorizontal: sizes.screenPadding,
    paddingTop: recipeLayout.listErrorPadding,
  },
  empty: {
    paddingHorizontal: sizes.screenPadding,
    paddingTop: recipeLayout.listEmptyPadding,
  },
});
