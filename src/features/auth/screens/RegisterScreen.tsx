import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { colors, spacing } from '../../../theme';
import { useRegisterMutation } from '../api';
import { authSize, authTypography } from '../authTheme';
import { AuthField } from '../components/AuthField';
import {
  AuthFormError,
  AuthFormFooter,
  AuthFormPage,
} from '../components/AuthFormPage';
import { useFormShake } from '../hooks/useFormShake';
import {
  passwordRequirements,
  registerSchema,
  type RegisterValues,
} from '../schema';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [register] = useRegisterMutation();
  const { animatedStyle, shake } = useFormShake();
  const [formError, setFormError] = useState('');
  const submitInProgress = useRef(false);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });
  const password = useWatch({ control, name: 'password' });

  const submitValidated = handleSubmit(
    async ({ firstName, email, password: enteredPassword }) => {
      Keyboard.dismiss();
      setFormError('');

      try {
        await register({
          firstName,
          email,
          password: enteredPassword,
        }).unwrap();
        if (navigation.isFocused()) {
          navigation.replace('Login', { registered: true });
        }
      } catch {
        setFormError('Could not submit the practice registration. Try again.');
      }
    },
    () => {
      setFormError('');
      shake();
    },
  );

  async function submit() {
    if (submitInProgress.current) {
      return;
    }

    submitInProgress.current = true;
    try {
      await submitValidated();
    } finally {
      submitInProgress.current = false;
    }
  }

  return (
    <AuthFormPage
      title="Create account"
      subtitle="This is a practice registration. Enter sample details, then use the demo account to sign in."
      onBack={navigation.popToTop}
      backDisabled={isSubmitting}
    >
      <Animated.View style={[styles.fields, animatedStyle]}>
        <AuthField
          control={control}
          name="firstName"
          label="First name"
          placeholder="Sample name"
          autoComplete="off"
          autoCapitalize="words"
          editable={!isSubmitting}
        />
        <AuthField
          control={control}
          name="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          editable={!isSubmitting}
        />
        <View style={styles.passwordGroup}>
          <AuthField
            control={control}
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            showPasswordToggle={false}
            editable={!isSubmitting}
          />
          <View style={styles.checklist}>
            <PasswordRule
              satisfied={password.length >= passwordRequirements.minimumLength}
              label="8+ characters"
            />
            <PasswordRule
              satisfied={passwordRequirements.number.test(password)}
              label="Contains a number"
            />
          </View>
        </View>
        <AuthField
          control={control}
          name="confirmPassword"
          label="Confirm password"
          placeholder="Repeat password"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
          showPasswordToggle={false}
          editable={!isSubmitting}
          returnKeyType="go"
          onSubmitEditing={submit}
        />
      </Animated.View>
      {formError ? <AuthFormError message={formError} /> : null}
      <View style={styles.submit}>
        <Button
          label={isSubmitting ? 'Submitting…' : 'Submit sample details'}
          onPress={submit}
          loading={isSubmitting}
        />
      </View>
      <AuthFormFooter
        question="Already have an account?"
        label="Sign in"
        onPress={() => navigation.replace('Login')}
        disabled={isSubmitting}
      />
    </AuthFormPage>
  );
}

function PasswordRule({
  satisfied,
  label,
}: {
  satisfied: boolean;
  label: string;
}) {
  const color = satisfied ? colors.success : colors.muted;

  return (
    <View
      accessible
      accessibilityLabel={`${label}, ${satisfied ? 'met' : 'required'}`}
      style={styles.rule}
    >
      <Icon
        name={satisfied ? 'check-circle' : 'circle'}
        size={authSize.ruleIcon}
        color={color}
      />
      <Text style={[styles.ruleLabel, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fields: { gap: spacing[16], marginTop: spacing[26] },
  passwordGroup: { gap: spacing[10] },
  checklist: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing[16],
    rowGap: spacing[6],
    paddingHorizontal: spacing[4],
  },
  rule: { flexDirection: 'row', alignItems: 'center', gap: spacing[6] },
  ruleLabel: authTypography.rule,
  submit: { marginTop: spacing[28] },
});
