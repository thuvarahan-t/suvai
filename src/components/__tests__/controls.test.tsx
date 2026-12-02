import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button } from '../Button';
import { Chip } from '../Chip';

describe('shared controls', () => {
  it('blocks a second submission while an action is loading', async () => {
    const onPress = jest.fn();
    const button = await render(<Button label="Sign in" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(onPress).toHaveBeenCalledTimes(1);

    await button.rerender(
      <Button label="Signing in…" loading onPress={onPress} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Signing in…' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('announces a selected category and sends its press to the caller', async () => {
    const onPress = jest.fn();
    await render(<Chip label="Chicken" selected onPress={onPress} />);

    const chip = screen.getByRole('button', {
      name: 'Chicken',
      selected: true,
    });
    await fireEvent.press(chip);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
