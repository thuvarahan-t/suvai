import { getGenericPassword, setGenericPassword } from 'react-native-keychain';
import type { AuthUser } from './schema';
import { restoreSession, saveSession } from './session';

jest.mock('react-native-keychain', () => ({
  ACCESSIBLE: { WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'ThisDeviceOnly' },
  getGenericPassword: jest.fn(),
  setGenericPassword: jest.fn(),
}));

const service = 'com.suvai.session';
const storage = 'keychain';
const accessToken = 'example-session-token';
const demoUser: AuthUser = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: 'https://dummyjson.com/icon/emilys/128',
};
const displayedDemoUser = {
  ...demoUser,
  firstName: 'Thuvarahan',
  lastName: '',
  username: 'thuvarahan',
  email: 'thuvarahan@example.com',
};

function mockStoredUser(user: AuthUser) {
  jest.mocked(getGenericPassword).mockResolvedValueOnce({
    service,
    storage,
    username: user.username,
    password: JSON.stringify({ accessToken, user }),
  });
}

it('presents the demo profile after login while storing the original account', async () => {
  jest.mocked(setGenericPassword).mockResolvedValueOnce({ service, storage });

  await expect(saveSession(demoUser, accessToken)).resolves.toEqual(
    displayedDemoUser,
  );
  expect(setGenericPassword).toHaveBeenCalledWith(
    demoUser.username,
    JSON.stringify({ accessToken, user: demoUser }),
    expect.objectContaining({ service }),
  );
});

it('presents the demo profile for an existing saved session', async () => {
  mockStoredUser(demoUser);

  await expect(restoreSession()).resolves.toEqual(displayedDemoUser);
});

it('preserves another account’s profile', async () => {
  const otherUser = { ...demoUser, id: 2, username: 'michaelw' };
  mockStoredUser(otherUser);

  await expect(restoreSession()).resolves.toEqual(otherUser);
});
