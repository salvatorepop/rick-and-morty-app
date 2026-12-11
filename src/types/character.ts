/**
 * Tipos del dominio, basados en la respuesta de la Rick and Morty API.
 * https://rickandmortyapi.com/documentation/#character-schema
 */

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

export interface NamedResource {
  name: string;
  url: string;
}

export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: string;
  origin: NamedResource;
  location: NamedResource;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface PageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: PageInfo;
  results: Character[];
}
