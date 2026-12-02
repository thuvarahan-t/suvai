import { act, renderHook } from '@testing-library/react-native';
import { SEARCH_DEBOUNCE_MS, useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('publishes only the last term after the typing pause', async () => {
    const { result, rerender } = await renderHook(useDebounce, {
      initialProps: '',
    });

    await rerender('chi');
    await act(() => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
    });
    expect(result.current).toBe('');

    await rerender('chicken');
    await act(() => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
    });
    expect(result.current).toBe('');

    await act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('chicken');
  });

  test('clears the current search immediately and cancels the pending term', async () => {
    const { result, rerender } = await renderHook(useDebounce, {
      initialProps: 'pasta',
    });
    await rerender('pasta bake');
    await rerender('');
    expect(result.current).toBe('');

    await act(() => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
    });
    await rerender('soup');
    expect(result.current).toBe('');

    await act(() => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
    });
    expect(result.current).toBe('soup');
  });
});
