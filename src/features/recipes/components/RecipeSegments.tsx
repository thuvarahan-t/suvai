import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, radii, sizes, typography } from '../../../theme';
import { recipeColors, recipeLayout } from '../recipeTheme';

const tabs = ['Ingredients', 'Method'] as const;
export type RecipeSegment = (typeof tabs)[number];

type RecipeSegmentsProps = {
  value: RecipeSegment;
  onChange: (value: RecipeSegment) => void;
};

const inset = (sizes.touch - recipeLayout.segmentHeight) / 2;

export function RecipeSegments({ value, onChange }: RecipeSegmentsProps) {
  const [width, setWidth] = useState(0);
  const position = useSharedValue<number>(0);
  const segmentWidth = Math.max(0, width / 2 - recipeLayout.segmentPadding);
  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value * segmentWidth }],
  }));

  function select(tab: RecipeSegment, index: number) {
    position.value = withSpring(index, { damping: 18, stiffness: 220 });
    onChange(tab);
  }

  return (
    <View
      style={styles.control}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
    >
      <View pointerEvents="none" style={styles.track} />
      <Animated.View
        pointerEvents="none"
        style={[styles.pill, { width: segmentWidth }, pillStyle]}
      />
      {tabs.map((tab, index) => (
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === value }}
          key={tab}
          onPress={() => select(tab, index)}
          style={styles.tab}
        >
          <Text style={styles.label}>{tab}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  control: {
    flexDirection: 'row',
    minHeight: sizes.touch,
  },
  track: {
    backgroundColor: colors.surface,
    borderRadius: recipeLayout.segmentRadius,
    position: 'absolute',
    top: inset,
    right: 0,
    bottom: inset,
    left: 0,
  },
  pill: {
    backgroundColor: colors.white,
    borderRadius: radii.tile,
    boxShadow: recipeColors.segmentShadow,
    position: 'absolute',
    top: inset + recipeLayout.segmentPadding,
    bottom: inset + recipeLayout.segmentPadding,
    left: recipeLayout.segmentPadding,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: sizes.touch,
  },
  label: {
    ...typography.callout,
    color: colors.ink,
    fontWeight: '600',
  },
});
