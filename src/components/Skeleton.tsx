import { useEffect } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors, radii } from '../theme';

export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const progress = useSharedValue(0);
  const width = useSharedValue(0);
  const animated = useAnimatedStyle(() => ({
    transform: [{ translateX: (progress.get() * 1.5 - 0.5) * width.get() }],
  }));

  useEffect(() => {
    progress.set(
      withRepeat(withTiming(1, { duration: 1300, easing: Easing.linear }), -1),
    );
    return () => cancelAnimation(progress);
  }, [progress]);

  return (
    <View
      accessible={false}
      onLayout={event => width.set(event.nativeEvent.layout.width)}
      style={[styles.skeleton, style]}
    >
      <Animated.View style={[styles.highlight, animated]} />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.shimmer,
    borderRadius: radii.input,
    overflow: 'hidden',
  },
  highlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '50%',
    experimental_backgroundImage: `linear-gradient(90deg, ${colors.transparent}, ${colors.glass}, ${colors.transparent})`,
  },
});
