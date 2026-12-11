import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('solo actualiza el valor cuando deja de cambiar', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'r' },
    });

    rerender({ value: 'ri' });
    rerender({ value: 'ric' });
    act(() => vi.advanceTimersByTime(399));
    expect(result.current).toBe('r');

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe('ric');
  });
});
