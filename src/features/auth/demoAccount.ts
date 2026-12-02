import type { AuthUser } from './schema';

const demoUserId = 1;
export const demoCredentials = { username: 'emilys', password: 'emilyspass' };

export function withDemoDisplayName(user: AuthUser): AuthUser {
  if (user.id === demoUserId && user.username === demoCredentials.username) {
    return { ...user, firstName: 'Thuvarahan', lastName: '' };
  }

  return user;
}
