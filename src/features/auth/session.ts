import {
  ACCESSIBLE,
  getGenericPassword,
  resetGenericPassword,
  setGenericPassword,
} from 'react-native-keychain';
import { z } from 'zod';
import { withDemoDisplayProfile } from './demoAccount';
import { authUserSchema, type AuthUser } from './schema';

const service = 'com.suvai.session';
const storedSessionSchema = z.object({
  accessToken: z.string().min(1),
  user: authUserSchema,
});

export async function saveSession(
  user: AuthUser,
  accessToken: string,
): Promise<AuthUser> {
  const credential = await setGenericPassword(
    user.username,
    JSON.stringify({ accessToken, user }),
    { service, accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
  );

  if (!credential) {
    throw new Error('Could not save the secure session');
  }

  return withDemoDisplayProfile(user);
}

export async function restoreSession(): Promise<AuthUser | null> {
  const credential = await getGenericPassword({ service });
  if (!credential) {
    return null;
  }

  try {
    const session = storedSessionSchema.safeParse(
      JSON.parse(credential.password),
    );
    if (session.success) {
      return withDemoDisplayProfile(session.data.user);
    }
  } catch {
    // Credentials written by another version may not use the current format.
  }

  await signOut();
  return null;
}

export async function signOut(): Promise<void> {
  const cleared = await resetGenericPassword({ service });
  if (!cleared) {
    throw new Error('Could not clear the secure session');
  }
}
