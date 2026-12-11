import { useEffect, useState } from 'react';

/**
 * Devuelve `value` solo después de que deja de cambiar durante `delay` ms.
 * Evita disparar una petición a la API por cada tecla.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
}
