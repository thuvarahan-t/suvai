import type { AuthUser } from './schema';

const demoUserId = 1;
export const demoCredentials = { username: 'emilys', password: 'emilyspass' };
const demoDisplayProfile = {
  firstName: 'Thuvarahan',
  lastName: '',
  username: 'thuvarahan',
  email: 'thuvarahan@example.com',
};

export function isDemoAccount(user: AuthUser): boolean {
  return (
    user.id === demoUserId &&
    (user.username === demoCredentials.username ||
      user.username === demoDisplayProfile.username)
  );
}

export function withDemoDisplayProfile(user: AuthUser): AuthUser {
  return isDemoAccount(user) ? { ...user, ...demoDisplayProfile } : user;
}
