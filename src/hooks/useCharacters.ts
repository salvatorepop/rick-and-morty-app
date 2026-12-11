import { useCallback, useEffect, useState } from 'react';
import { fetchCharacters } from '../api/charactersApi';
import type { CharactersResponse } from '../types/character';

type Status = 'loading' | 'success' | 'error';

interface UseCharactersResult {
  data: CharactersResponse | null;
  status: Status;
  error: string | null;
  retry: () => void;
}

interface RequestState {
  /** Identifica a qué petición pertenece la respuesta guardada. */
  key: string | null;
  data: CharactersResponse | null;
  error: string | null;
}

/**
 * Encapsula la petición de personajes:
 * - Cancela la petición anterior cuando cambian la página o la búsqueda,
 *   así nunca se pinta una respuesta vieja encima de una nueva.
 * - El estado "cargando" se deriva: si la última respuesta no corresponde a
 *   la petición actual, estamos cargando. Evita estados inconsistentes.
 */
export function useCharacters(page: number, name: string): UseCharactersResult {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<RequestState>({ key: null, data: null, error: null });
  const requestKey = `${page}|${name}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters({ page, name }, controller.signal)
      .then((data) => setState({ key: requestKey, data, error: null }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const error = err instanceof Error ? err.message : 'Error desconocido';
        setState((prev) => ({ key: requestKey, data: prev.data, error }));
      });

    return () => controller.abort();
  }, [page, name, requestKey]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  let status: Status = 'success';
  if (state.key !== requestKey) status = 'loading';
  else if (state.error) status = 'error';

  return { data: state.data, status, error: state.error, retry };
}
