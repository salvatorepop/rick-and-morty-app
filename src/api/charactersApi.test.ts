import { describe, expect, it, vi } from 'vitest';
import { createResponse, rick } from '../test/fixtures';
import { API_BASE_URL, fetchCharacters } from './charactersApi';

function mockFetch(body: unknown, status = 200) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

describe('fetchCharacters', () => {
  it('pide la página y el nombre indicados', async () => {
    const fetchSpy = mockFetch(createResponse([rick]));

    const data = await fetchCharacters({ page: 2, name: ' rick ' });

    expect(fetchSpy).toHaveBeenCalledWith(
      `${API_BASE_URL}/character?page=2&name=rick`,
      expect.any(Object),
    );
    expect(data.results).toEqual([rick]);
  });

  it('no envía el parámetro name si la búsqueda está vacía', async () => {
    const fetchSpy = mockFetch(createResponse([rick]));
    await fetchCharacters({ page: 1, name: '   ' });
    expect(fetchSpy.mock.calls[0][0]).toBe(`${API_BASE_URL}/character?page=1`);
  });

  it('trata el 404 (sin coincidencias) como una lista vacía', async () => {
    mockFetch({ error: 'There is nothing here' }, 404);
    const data = await fetchCharacters({ name: 'zzz' });
    expect(data.results).toEqual([]);
    expect(data.info.pages).toBe(0);
  });

  it('lanza un error ante otras respuestas fallidas', async () => {
    mockFetch({}, 500);
    await expect(fetchCharacters()).rejects.toThrow('Error 500');
  });
});
