import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { Easing, FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../../components/Icon';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { colors, sizes, spacing, typography } from '../../../theme';
import { authSize, authTypography } from '../authTheme';

const headingEntrance = FadeInDown.withInitialValues({
  opacity: 0,
  transform: [{ translateY: 16 }],
})
  .duration(500)
  .easing(Easing.bezier(0.2, 0.8, 0.2, 1));

type AuthFormPageProps = {
  title: string;
  subtitle: string;
  onBack: () => void;
  backDisabled?: boolean;
  children: ReactNode;
};

export function AuthFormPage({
  title,
  subtitle,
  onBack,
  backDisabled = false,
  children,
}: AuthFormPageProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: Math.max(insets.top, spacing[56]),
            paddingBottom: Math.max(insets.bottom + spacing[6], spacing[40]),
          },
        ]}
      >
        <Animated.View entering={headingEntrance}>
          <View
            accessibilityElementsHidden={backDisabled}
            importantForAccessibility={
              backDisabled ? 'no-hide-descendants' : 'auto'
            }
            pointerEvents={backDisabled ? 'none' : 'auto'}
            style={styles.back}
          >
            <ScreenHeader onBack={onBack} plain />
          </View>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {children}
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type AuthFormFooterProps = {
  question: string;
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function AuthFormFooter({
  question,
  label,
  onPress,
  disabled = false,
}: AuthFormFooterProps) {
  return (
    <View style={styles.footer}>
      <Text style={styles.question}>{question}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        style={styles.link}
      >
        <Text style={styles.linkText}>{label}</Text>
      </Pressable>
    </View>
  );
}

export function AuthFormError({ message }: { message: string }) {
  return (
    <Animated.View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      entering={FadeIn.duration(300)}
      style={styles.error}
    >
      <Icon name="alert-circle" size={sizes.iconSmall} color={colors.danger} />
      <Text style={styles.errorText}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: sizes.authPadding },
  back: {
    alignSelf: 'flex-start',
    marginLeft: -spacing[10],
    marginBottom: authSize.touch - sizes.touch,
  },
  title: {
    ...typography.largeTitle,
    color: colors.ink,
    marginTop: spacing[10],
  },
  subtitle: {
    ...typography.body,
    color: colors.secondary,
    marginTop: spacing[6],
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing[22],
  },
  question: { ...authTypography.formCopy, color: colors.secondary },
  link: {
    minHeight: sizes.touch,
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  },
  linkText: { ...authTypography.link, color: colors.accentDark },
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    marginTop: spacing[16],
  },
  errorText: {
    ...authTypography.formCopy,
    flexShrink: 1,
    color: colors.danger,
  },
});
