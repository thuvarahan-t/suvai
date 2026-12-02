import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, sizes, spacing, typography } from '../theme';

type Props = { label: string; selected: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.touch, pressed && styles.pressed]}
    >
      <View style={[styles.chip, selected && styles.selected]}>
        <Text style={[styles.text, selected && styles.selectedText]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  touch: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    justifyContent: 'center',
  },
  chip: {
    minHeight: sizes.chipHeight,
    paddingHorizontal: spacing[16],
    borderRadius: radii.chip,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: { backgroundColor: colors.ink },
  text: { ...typography.callout, color: colors.ink },
  selectedText: { color: colors.white },
  pressed: { opacity: 0.75 },
});
