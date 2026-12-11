import type { CharactersResponse } from '../types/character';

export const API_BASE_URL = 'https://rickandmortyapi.com/api';

export interface FetchCharactersParams {
  page?: number;
  name?: string;
}

const EMPTY_RESPONSE: CharactersResponse = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};

/**
 * Obtiene una página de personajes. La API devuelve 20 por página.
 *
 * La API responde 404 cuando un filtro no tiene coincidencias; eso no es un
 * error para la UI, así que lo traducimos a una respuesta vacía.
 */
export async function fetchCharacters(
  { page = 1, name = '' }: FetchCharactersParams = {},
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  const trimmedName = name.trim();
  if (trimmedName) params.set('name', trimmedName);

  const response = await fetch(`${API_BASE_URL}/character?${params}`, { signal });

  if (response.status === 404) return EMPTY_RESPONSE;
  if (!response.ok) {
    throw new Error(`Error ${response.status} al obtener los personajes`);
  }

  return (await response.json()) as CharactersResponse;
}
