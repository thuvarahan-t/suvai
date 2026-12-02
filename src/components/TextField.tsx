import { useEffect, useRef, useState, type ComponentProps } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, radii, sizes, spacing, typography } from '../theme';
import { Icon, type FeatherName } from './Icon';

type Props = TextInputProps & {
  label: string;
  error?: string;
  icon?: FeatherName;
  showPasswordToggle?: boolean;
  ref?: ComponentProps<typeof TextInput>['ref'];
};

export function TextField({
  label,
  error,
  icon,
  showPasswordToggle = true,
  secureTextEntry = false,
  onFocus,
  onBlur,
  ref,
  ...props
}: Props) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const previousError = useRef<string | undefined>(undefined);
  const translateX = useSharedValue(0);
  const animated = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.get() }],
  }));

  useEffect(() => {
    if (error && error !== previousError.current) {
      translateX.set(
        withSequence(
          withTiming(-6, { duration: 55 }),
          withTiming(6, { duration: 70 }),
          withTiming(-3, { duration: 70 }),
          withTiming(0, { duration: 65 }),
        ),
      );
    }
    previousError.current = error;
  }, [error, translateX]);

  return (
    <Animated.View style={[styles.field, animated]}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.control,
          focused && styles.focused,
          error && styles.invalid,
        ]}
      >
        {icon && (
          <Icon name={icon} size={sizes.iconMedium} color={colors.tertiary} />
        )}
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={error}
          placeholderTextColor={colors.muted}
          selectionColor={colors.accent}
          underlineColorAndroid={colors.transparent}
          {...props}
          ref={ref}
          style={[styles.input, props.style]}
          secureTextEntry={secureTextEntry && !revealed}
          onFocus={event => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocused(false);
            onBlur?.(event);
          }}
        />
        {secureTextEntry && showPasswordToggle && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={revealed ? 'Hide password' : 'Show password'}
            onPress={() => setRevealed(previous => !previous)}
            style={styles.toggle}
          >
            <Icon
              name={revealed ? 'eye-off' : 'eye'}
              size={sizes.iconMedium}
              color={colors.tertiary}
            />
          </Pressable>
        )}
      </View>
      {error && (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing[6] },
  label: {
    ...typography.footnote,
    color: colors.secondary,
    marginLeft: spacing[4],
  },
  control: {
    flexDirection: 'row',
    minHeight: sizes.inputHeight,
    alignItems: 'center',
    paddingLeft: spacing[14],
    borderWidth: 1.5,
    borderColor: colors.transparent,
    borderRadius: radii.input,
    backgroundColor: colors.surface,
    gap: spacing[8],
  },
  focused: {
    backgroundColor: colors.bg,
    borderColor: colors.accent,
    boxShadow: [
      { offsetX: 0, offsetY: 0, spreadDistance: 3, color: colors.focusRing },
    ],
  },
  invalid: {
    backgroundColor: colors.bg,
    borderColor: colors.danger,
    boxShadow: [
      { offsetX: 0, offsetY: 0, spreadDistance: 3, color: colors.errorRing },
    ],
  },
  input: {
    ...typography.body,
    flex: 1,
    minHeight: sizes.touch,
    paddingVertical: spacing[10],
    paddingHorizontal: 0,
    marginRight: spacing[12],
    color: colors.ink,
  },
  toggle: {
    width: sizes.touch,
    height: sizes.touch,
    marginLeft: -spacing[14],
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: { ...typography.footnote, color: colors.danger },
});
