import type { ImageSourcePropType } from 'react-native';
import { isDemoAccount } from './demoAccount';
import type { AuthUser } from './schema';

const demoAvatar: ImageSourcePropType = require('./assets/demo-avatar.jpg');

export function getUserAvatarSource(
  user: AuthUser | null | undefined,
): ImageSourcePropType | undefined {
  if (!user) {
    return undefined;
  }

  if (isDemoAccount(user)) {
    return demoAvatar;
  }

  return user.image ? { uri: user.image } : undefined;
}
