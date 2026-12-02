import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, sizes, typography } from '../theme';
import { Icon } from './Icon';

type Props = {
  onBack?: () => void;
  title?: string;
  plain?: boolean;
};

export function ScreenHeader({ onBack, title, plain = false }: Props) {
  return (
    <View style={styles.header}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <View style={[styles.backBackground, plain && styles.plain]}>
            <Icon
              name="chevron-left"
              size={sizes.iconLarge}
              color={colors.ink}
            />
          </View>
        </Pressable>
      )}
      {title && <Text style={styles.title}>{title}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center' },
  back: { height: sizes.touch, width: sizes.touch, justifyContent: 'center' },
  backBackground: {
    width: 44,
    height: 44,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plain: { backgroundColor: colors.transparent, alignItems: 'flex-start' },
  pressed: { opacity: 0.7 },
  title: { ...typography.h3, color: colors.ink },
});
