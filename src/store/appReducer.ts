import type { Character } from '../types/character';

export type View = 'all' | 'favorites';

export interface AppState {
  view: View;
  searchTerm: string;
  page: number;
  favorites: Character[];
  selectedCharacter: Character | null;
}

export type AppAction =
  | { type: 'view/changed'; view: View }
  | { type: 'search/changed'; searchTerm: string }
  | { type: 'page/changed'; page: number }
  | { type: 'favorites/toggled'; character: Character }
  | { type: 'favorites/removed'; id: number }
  | { type: 'detail/opened'; character: Character }
  | { type: 'detail/closed' };

export const initialState: AppState = {
  view: 'all',
  searchTerm: '',
  page: 1,
  favorites: [],
  selectedCharacter: null,
};

/**
 * Reducer puro: toda la lógica de cómo cambia el estado vive aquí,
 * lo que lo hace predecible y fácil de probar sin renderizar nada.
 */
export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'view/changed':
      if (state.view === action.view) return state;
      return { ...state, view: action.view, page: 1 };

    case 'search/changed':
      // Un nuevo término de búsqueda siempre regresa a la primera página.
      return { ...state, searchTerm: action.searchTerm, page: 1 };

    case 'page/changed':
      return { ...state, page: Math.max(1, action.page) };

    case 'favorites/toggled': {
      const isFavorite = state.favorites.some((fav) => fav.id === action.character.id);
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter((fav) => fav.id !== action.character.id)
          : [...state.favorites, action.character],
      };
    }

    case 'favorites/removed':
      return {
        ...state,
        favorites: state.favorites.filter((fav) => fav.id !== action.id),
      };

    case 'detail/opened':
      return { ...state, selectedCharacter: action.character };

    case 'detail/closed':
      return { ...state, selectedCharacter: null };

    default:
      return state;
  }
}
