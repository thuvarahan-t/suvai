import { loginSchema, registerSchema } from './schema';

const validRegistration = {
  firstName: 'Emily',
  email: 'emily@example.com',
  password: 'recipe123',
  confirmPassword: 'recipe123',
};

describe('auth validation', () => {
  it('normalizes the demo username and preserves the password', () => {
    expect(
      loginSchema.parse({ username: ' emilys ', password: 'emilyspass' }),
    ).toEqual({ username: 'emilys', password: 'emilyspass' });
  });

  it('reports the required fields for blank credentials', () => {
    const result = loginSchema.safeParse({ username: ' ', password: '' });

    expect(result.error?.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          path: ['username'],
          message: 'Enter your username',
        }),
        expect.objectContaining({
          path: ['password'],
          message: 'Enter your password',
        }),
      ]),
    );
  });

  it('accepts a valid registration and rejects a weak or mismatched password', () => {
    expect(registerSchema.safeParse(validRegistration).success).toBe(true);

    const result = registerSchema.safeParse({
      ...validRegistration,
      password: 'onlyletters',
    });

    expect(result.error?.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: ['password'] }),
        expect.objectContaining({
          path: ['confirmPassword'],
          message: 'Passwords don’t match',
        }),
      ]),
    );
  });
});
