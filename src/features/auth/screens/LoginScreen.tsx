import { zodResolver } from '@hookform/resolvers/zod';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { useToast } from '../../../components/Toast';
import { colors, radii, sizes, spacing } from '../../../theme';
import { useLoginMutation } from '../api';
import { authSize, authTypography } from '../authTheme';
import { AuthField } from '../components/AuthField';
import {
  AuthFormError,
  AuthFormFooter,
  AuthFormPage,
} from '../components/AuthFormPage';
import { demoCredentials } from '../demoAccount';
import { useFormShake } from '../hooks/useFormShake';
import { loginSchema, type LoginValues } from '../schema';
import { setSession } from '../slice';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const showToast = useToast();
  const [login] = useLoginMutation();
  const { animatedStyle, shake } = useFormShake();
  const [formError, setFormError] = useState('');
  const submitInProgress = useRef(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  usePreventRemove(isSubmitting, () => {});

  useEffect(() => {
    if (route.params?.registered) {
      showToast('Account created — sign in to continue');
      navigation.setParams({ registered: false });
    }
  }, [navigation, route.params?.registered, showToast]);

  const submitValidated = handleSubmit(
    async values => {
      Keyboard.dismiss();
      setFormError('');

      try {
        const user = await login(values).unwrap();
        dispatch(setSession(user));
        showToast(`Welcome, ${user.firstName}`);
      } catch (error) {
        const status =
          error && typeof error === 'object' && 'status' in error
            ? error.status
            : undefined;

        if (status === 400 || status === 401 || status === 403) {
          setFormError('Incorrect username or password');
          shake();
        } else if (status === 'CUSTOM_ERROR') {
          setFormError('Could not start a secure session — try again');
        } else {
          setFormError('Network error — try again');
        }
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

  function goBack() {
    if (!submitInProgress.current) {
      navigation.popToTop();
    }
  }

  function openRegistration() {
    if (!submitInProgress.current) {
      navigation.replace('Register');
    }
  }

  return (
    <AuthFormPage
      title="Welcome back"
      subtitle="Sign in to continue to Suvai."
      onBack={goBack}
      backDisabled={isSubmitting}
    >
      <Pressable
        accessibilityRole="button"
        disabled={isSubmitting}
        hitSlop={{ top: spacing[4], bottom: spacing[4] }}
        onPress={() => {
          reset(demoCredentials);
          setFormError('');
        }}
        style={({ pressed }) => [styles.demo, pressed && styles.pressed]}
      >
        <Icon
          name="user-check"
          size={sizes.iconSmall}
          color={colors.accentTintText}
        />
        <Text style={styles.demoLabel}>Use demo account</Text>
      </Pressable>
      <Animated.View style={[styles.fields, animatedStyle]}>
        <AuthField
          control={control}
          name="username"
          label="Username"
          placeholder={demoCredentials.username}
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect={false}
          editable={!isSubmitting}
        />
        <AuthField
          control={control}
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
          editable={!isSubmitting}
          returnKeyType="go"
          onSubmitEditing={submit}
        />
      </Animated.View>
      {formError ? <AuthFormError message={formError} /> : null}
      <View style={styles.submit}>
        <Button
          label={isSubmitting ? 'Signing in…' : 'Sign in'}
          onPress={submit}
          loading={isSubmitting}
        />
      </View>
      <AuthFormFooter
        question="New to Suvai?"
        label="Create account"
        onPress={openRegistration}
        disabled={isSubmitting}
      />
    </AuthFormPage>
  );
}

const styles = StyleSheet.create({
  demo: {
    height: authSize.demoHeight,
    borderRadius: radii.pill,
    marginTop: spacing[22],
    paddingHorizontal: spacing[14],
    gap: spacing[8],
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentTint,
  },
  demoLabel: { ...authTypography.demo, color: colors.accentTintText },
  pressed: { transform: [{ scale: 0.97 }] },
  fields: { gap: spacing[16], marginTop: spacing[22] },
  submit: { marginTop: spacing[26] },
});
