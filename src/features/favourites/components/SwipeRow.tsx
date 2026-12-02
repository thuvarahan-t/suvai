import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  FadeInDown,
  LinearTransition,
  cancelAnimation,
  clamp,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  type ExitAnimationsValues,
  type SharedValue,
} from 'react-native-reanimated';
import { Icon } from '../../../components/Icon';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { getRecipeImageSource } from '../../recipes/images';
import type { Favourite } from '../slice';
import { favouritesLayout } from '../theme';

const collapseDuration = 320;
const rowSpring = { damping: 22, stiffness: 210, mass: 0.85 };
const rowLayoutTransition = LinearTransition.duration(collapseDuration);

function collapseRow({ currentHeight }: ExitAnimationsValues) {
  'worklet';
  return {
    initialValues: { height: currentHeight, opacity: 1 },
    animations: {
      height: withTiming(0, { duration: collapseDuration }),
      opacity: withTiming(0, { duration: 250 }),
    },
  };
}

type SwipeRowProps = {
  favourite: Favourite;
  index: number;
  openRowId: SharedValue<string | null>;
  onOpen: () => void;
  onRemove: () => void;
};

export function SwipeRow({
  favourite,
  index,
  openRowId,
  onOpen,
  onRemove,
}: SwipeRowProps) {
  const { id, title, area, category } = favourite;
  const image = getRecipeImageSource(favourite);
  const offset = useSharedValue(0);
  const startingOffset = useSharedValue(0);
  const subtitle = [area, category].filter(Boolean).join(' · ');

  useAnimatedReaction(
    () => openRowId.get() === id,
    (isOpen, wasOpen) => {
      if (!isOpen && wasOpen) {
        offset.set(withSpring(0, rowSpring));
      }
    },
  );

  const pan = Gesture.Pan()
    .activeOffsetX([
      -favouritesLayout.horizontalActivation,
      favouritesLayout.horizontalActivation,
    ])
    .failOffsetY([
      -favouritesLayout.verticalFailure,
      favouritesLayout.verticalFailure,
    ])
    .onStart(() => {
      cancelAnimation(offset);
      startingOffset.set(offset.get());
      if (openRowId.get() !== id) {
        openRowId.set(null);
      }
    })
    .onUpdate(({ translationX }) => {
      offset.set(
        clamp(
          startingOffset.get() + translationX,
          -favouritesLayout.rowSwipeLimit,
          0,
        ),
      );
    })
    .onEnd(() => {
      const isOpen = offset.get() < -favouritesLayout.rowSnapThreshold;
      openRowId.set(isOpen ? id : null);
      offset.set(
        withSpring(isOpen ? -favouritesLayout.removeWidth : 0, rowSpring),
      );
    })
    .onFinalize((_event, didEnd) => {
      if (!didEnd) {
        const restingOffset =
          openRowId.get() === id ? -favouritesLayout.removeWidth : 0;
        offset.set(withSpring(restingOffset, rowSpring));
      }
    });

  const translation = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));

  function handlePress() {
    if (openRowId.get()) {
      openRowId.set(null);
    } else {
      onOpen();
    }
  }

  function handleRemove() {
    openRowId.set(null);
    onRemove();
  }

  return (
    <Animated.View
      entering={FadeInDown.duration(500)
        .delay(Math.min(index, 8) * 50)
        .easing(Easing.ease)
        .withInitialValues({ transform: [{ translateY: spacing[22] }] })}
      exiting={collapseRow}
      layout={rowLayoutTransition}
      style={styles.container}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[StyleSheet.absoluteFill, styles.actionBackground]}
      >
        <Pressable onPress={handleRemove} style={styles.remove}>
          <Icon name="trash-2" size={sizes.iconMedium} color={colors.white} />
          <Text style={styles.removeLabel}>Remove</Text>
        </Pressable>
      </View>
      <GestureDetector gesture={pan}>
        <Animated.View style={translation}>
          <Pressable
            accessibilityActions={[
              { name: 'remove', label: 'Remove from Favourites' },
            ]}
            accessibilityLabel={title}
            accessibilityRole="button"
            onAccessibilityAction={({ nativeEvent }) => {
              if (nativeEvent.actionName === 'remove') {
                handleRemove();
              }
            }}
            onPress={handlePress}
            style={styles.row}
          >
            <Image source={image} style={styles.thumbnail} />
            <View style={styles.copy}>
              <Text numberOfLines={1} style={styles.title}>
                {title}
              </Text>
              {!!subtitle && (
                <Text numberOfLines={1} style={styles.subtitle}>
                  {subtitle}
                </Text>
              )}
            </View>
            <Icon
              name="chevron-right"
              size={favouritesLayout.chevron}
              color={colors.chevron}
            />
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.row,
    marginBottom: spacing[10],
    overflow: 'hidden',
  },
  actionBackground: {
    alignItems: 'flex-end',
    backgroundColor: colors.danger,
  },
  remove: {
    alignItems: 'center',
    flex: 1,
    gap: spacing[4],
    justifyContent: 'center',
    width: favouritesLayout.removeWidth,
  },
  removeLabel: {
    ...typography.footnote,
    color: colors.white,
  },
  row: {
    alignItems: 'center',
    backgroundColor: colors.row,
    flexDirection: 'row',
    gap: spacing[14],
    paddingEnd: spacing[14],
    paddingStart: spacing[12],
    paddingVertical: spacing[12],
  },
  thumbnail: {
    backgroundColor: colors.surface,
    borderRadius: radii.input,
    height: favouritesLayout.thumbnail,
    width: favouritesLayout.thumbnail,
  },
  copy: {
    flex: 1,
    gap: spacing[3],
  },
  title: {
    ...typography.body,
    color: colors.ink,
    fontWeight: typography.h3.fontWeight,
    letterSpacing: favouritesLayout.rowTitleTracking,
  },
  subtitle: {
    ...typography.callout,
    color: colors.tertiary,
    fontSize: favouritesLayout.rowSubtitleSize,
    fontWeight: typography.body.fontWeight,
  },
});
