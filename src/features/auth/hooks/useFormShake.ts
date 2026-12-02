import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export function useFormShake() {
  const offset = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));

  function shake() {
    const step = { duration: 90 };
    offset.set(
      withSequence(
        withTiming(-8, step),
        withTiming(7, step),
        withTiming(-5, step),
        withTiming(3, step),
        withTiming(0, step),
      ),
    );
  }

  return { animatedStyle, shake };
}
