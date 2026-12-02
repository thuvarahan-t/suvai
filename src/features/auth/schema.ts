import { z } from 'zod';

export const passwordRequirements = { minimumLength: 8, number: /\d/ };

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'Enter your username')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Enter your password')
    .min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Enter your first name'),
    email: z.string().trim().email('Enter a valid email address'),
    password: z
      .string()
      .refine(
        value =>
          value.length >= passwordRequirements.minimumLength &&
          passwordRequirements.number.test(value),
        'Use 8+ characters including a number',
      ),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine(
    value => !value.confirmPassword || value.password === value.confirmPassword,
    { message: 'Passwords don’t match', path: ['confirmPassword'] },
  );

export const authUserSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  image: z.string(),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
