import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Icon, type FeatherName } from '../../components/Icon';
import { selectFavourites } from '../../features/favourites/slice';
import { colors, radii, sizes, spacing, typography } from '../../theme';
import { useAppSelector } from '../hooks';
import type { AppTabsParamList } from './types';

const icons: Record<keyof AppTabsParamList, FeatherName> = {
  Discover: 'compass',
  Favourites: 'heart',
  Profile: 'user',
};

export function TabBar({ state, navigation, insets }: BottomTabBarProps) {
  const count = useAppSelector(
    stateValue => selectFavourites(stateValue).length,
  );
  const activeRoute = state.routes[state.index];

  if (getFocusedRouteNameFromRoute(activeRoute) === 'Details') {
    return null;
  }

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]}>
      {state.routes.map((route, index) => {
        const name = route.name as keyof AppTabsParamList;
        const selected = index === state.index;
        const color = selected ? colors.ink : colors.tertiary;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={
              name === 'Favourites' && count
                ? `Favourites, ${count} saved`
                : name
            }
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!selected && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            }}
            onLongPress={() =>
              navigation.emit({ type: 'tabLongPress', target: route.key })
            }
            style={styles.tab}
          >
            <View>
              <Icon name={icons[name]} size={sizes.iconLarge} color={color} />
              {name === 'Favourites' && count > 0 && (
                <Animated.View
                  key={count}
                  entering={ZoomIn.springify()}
                  style={styles.badge}
                >
                  <Text style={styles.count}>{count > 99 ? '99+' : count}</Text>
                </Animated.View>
              )}
            </View>
            <Text style={[styles.label, { color }]}>{route.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.glass,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.separator,
  },
  tab: {
    flex: 1,
    minHeight: sizes.tabContentHeight,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
  },
  label: typography.caption,
  badge: {
    position: 'absolute',
    top: -spacing[4],
    right: -spacing[10],
    minWidth: sizes.tabBadge,
    minHeight: sizes.tabBadge,
    paddingHorizontal: spacing[4],
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: { ...typography.badge, color: colors.white },
});
