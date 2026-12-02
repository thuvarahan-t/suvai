import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, sizes, spacing, typography } from '../theme';
import { Icon, type FeatherName } from './Icon';

const appearances = {
  primary: { background: colors.ink, text: colors.white },
  secondary: { background: colors.surface, text: colors.ink },
  tint: { background: colors.accentTint, text: colors.accentTintText },
  danger: { background: colors.dangerTint, text: colors.danger },
} as const;

type Props = {
  label: string;
  onPress: () => void;
  variant?: keyof typeof appearances;
  loading?: boolean;
  disabled?: boolean;
  icon?: FeatherName;
  compact?: boolean;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  compact = false,
}: Props) {
  const appearance = appearances[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        compact && styles.compact,
        { backgroundColor: appearance.background },
        pressed && styles.pressed,
        loading && styles.loading,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={appearance.text} />
      ) : icon ? (
        <Icon name={icon} size={sizes.iconMedium} color={appearance.text} />
      ) : null}
      <Text style={[styles.label, { color: appearance.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: sizes.buttonHeight,
    paddingHorizontal: spacing[20],
    paddingVertical: spacing[12],
    borderRadius: radii.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
  },
  compact: {
    minHeight: sizes.touch,
    paddingHorizontal: spacing[24],
    borderRadius: radii.pill,
    alignSelf: 'center',
    paddingVertical: spacing[10],
  },
  label: { ...typography.body, fontWeight: '600', textAlign: 'center' },
  pressed: { transform: [{ scale: 0.97 }] },
  loading: { opacity: 0.85 },
  disabled: { opacity: 0.55 },
});
