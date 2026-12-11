import type { Character, CharactersResponse } from '../types/character';

export function createCharacter(overrides: Partial<Character> = {}): Character {
  const id = overrides.id ?? 1;
  return {
    id,
    name: `Personaje ${id}`,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
    episode: [],
    url: `https://rickandmortyapi.com/api/character/${id}`,
    created: '2017-11-04T18:48:46.250Z',
    ...overrides,
  };
}

export function createResponse(characters: Character[], pages = 1): CharactersResponse {
  return {
    info: { count: characters.length, pages, next: null, prev: null },
    results: characters,
  };
}

export const rick = createCharacter({ id: 1, name: 'Rick Sanchez' });
export const morty = createCharacter({ id: 2, name: 'Morty Smith' });
