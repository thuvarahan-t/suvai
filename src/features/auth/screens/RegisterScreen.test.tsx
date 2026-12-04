import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { RegisterScreen } from './RegisterScreen';

const mockRegister = jest.fn();

jest.mock('../api', () => ({ useRegisterMutation: () => [mockRegister] }));
jest.mock('react-native-reanimated', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  const entrance = {
    withInitialValues: jest.fn().mockReturnThis(),
    duration: jest.fn().mockReturnThis(),
    easing: jest.fn().mockReturnThis(),
  };
  return {
    __esModule: true,
    default: { View },
    Easing: { bezier: jest.fn() },
    FadeIn: entrance,
    FadeInDown: entrance,
    useAnimatedStyle: jest.fn(),
    useSharedValue: (value: number) => ({ get: () => value, set: jest.fn() }),
    withSequence: jest.fn(),
    withTiming: jest.fn(),
  };
});
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

it('explains the simulation and returns to demo sign-in after submission', async () => {
  const replace = jest.fn();
  const navigation = {
    replace,
    isFocused: () => true,
    popToTop: jest.fn(),
  } as unknown as ComponentProps<typeof RegisterScreen>['navigation'];
  mockRegister.mockReturnValue({ unwrap: () => Promise.resolve(null) });

  await render(
    <RegisterScreen
      navigation={navigation}
      route={{ key: 'register', name: 'Register' }}
    />,
  );

  expect(screen.getByText(/This is a practice registration/)).toBeTruthy();
  await fireEvent.changeText(screen.getByLabelText('First name'), 'Sample');
  await fireEvent.changeText(
    screen.getByLabelText('Email'),
    'sample@example.com',
  );
  await fireEvent.changeText(screen.getByLabelText('Password'), 'sample123');
  await fireEvent.changeText(
    screen.getByLabelText('Confirm password'),
    'sample123',
  );
  await fireEvent.press(
    screen.getByRole('button', { name: 'Submit sample details' }),
  );

  expect(mockRegister).toHaveBeenCalledTimes(1);
  expect(mockRegister).toHaveBeenCalledWith({
    firstName: 'Sample',
    email: 'sample@example.com',
    password: 'sample123',
  });
  expect(replace).toHaveBeenCalledWith('Login', { registered: true });
});
