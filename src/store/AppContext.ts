import { createContext } from 'react';
import type { Character } from '../types/character';
import type { AppState, View } from './appReducer';

export interface AppActions {
  changeView: (view: View) => void;
  changeSearchTerm: (searchTerm: string) => void;
  changePage: (page: number) => void;
  toggleFavorite: (character: Character) => void;
  removeFavorite: (id: number) => void;
  openDetail: (character: Character) => void;
  closeDetail: () => void;
}

/**
 * Separamos estado y acciones en dos contextos: los componentes que solo
 * disparan acciones (p. ej. un botón) no se vuelven a renderizar cuando
 * cambia el estado, porque el objeto de acciones es estable.
 */
export const AppStateContext = createContext<AppState | null>(null);
export const AppActionsContext = createContext<AppActions | null>(null);
