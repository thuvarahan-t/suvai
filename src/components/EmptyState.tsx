import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, radii, sizes, spacing, typography } from '../theme';
import { Button } from './Button';
import { Icon, type FeatherName } from './Icon';

type Props = {
  icon: FeatherName;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'accent' | 'neutral';
  actionVariant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
};

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  tone = 'accent',
  actionVariant = 'primary',
  style,
}: Props) {
  return (
    <Animated.View
      entering={FadeInDown.duration(450)}
      style={[styles.root, style]}
    >
      <View style={[styles.icon, tone === 'neutral' && styles.neutral]}>
        <Icon
          name={icon}
          size={sizes.iconHero}
          color={tone === 'neutral' ? colors.secondary : colors.accent}
        />
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction && (
        <View style={styles.action}>
          <Button
            label={actionLabel}
            onPress={onAction}
            variant={actionVariant}
            compact
          />
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: spacing[10],
    paddingHorizontal: spacing[20],
  },
  icon: {
    width: sizes.emptyIcon,
    height: sizes.emptyIcon,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[8],
    backgroundColor: colors.accentTint,
  },
  neutral: { backgroundColor: colors.surface },
  title: { ...typography.h2, textAlign: 'center', color: colors.ink },
  description: {
    ...typography.callout,
    fontWeight: '400',
    lineHeight: 22,
    textAlign: 'center',
    color: colors.secondary,
  },
  action: { marginTop: spacing[14] },
});
