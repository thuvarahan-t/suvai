import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { z } from 'zod';
import {
  authUserSchema,
  type AuthUser,
  type LoginValues,
  type RegisterValues,
} from './schema';
import { saveSession } from './session';

const loginResponseSchema = authUserSchema.extend({
  accessToken: z.string().min(1),
});

type RegisterRequest = Omit<RegisterValues, 'confirmPassword'>;

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    timeout: 12000,
  }),
  endpoints: builder => ({
    login: builder.mutation<AuthUser, LoginValues>({
      async queryFn(credentials, _api, _options, baseQuery) {
        const result = await baseQuery({
          url: '/auth/login',
          method: 'POST',
          body: { ...credentials, expiresInMins: 60 },
        });
        if (result.error) {
          return { error: result.error };
        }

        const parsed = loginResponseSchema.safeParse(result.data);
        if (!parsed.success) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: 'Invalid session response',
            },
          };
        }

        const { accessToken, ...profile } = parsed.data;
        try {
          // Store the token before returning the profile to Redux.
          const user = await saveSession(profile, accessToken);
          return { data: user };
        } catch {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: 'Secure session unavailable',
            },
          };
        }
      },
    }),
    register: builder.mutation<null, RegisterRequest>({
      query: fields => ({ url: '/users/add', method: 'POST', body: fields }),
      transformResponse: () => null,
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
