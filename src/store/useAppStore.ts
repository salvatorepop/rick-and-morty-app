import { useContext } from 'react';
import { AppActionsContext, AppStateContext } from './AppContext';

export function useAppState() {
  const state = useContext(AppStateContext);
  if (!state) throw new Error('useAppState debe usarse dentro de <AppProvider>');
  return state;
}

export function useAppActions() {
  const actions = useContext(AppActionsContext);
  if (!actions) throw new Error('useAppActions debe usarse dentro de <AppProvider>');
  return actions;
}

/** Selector derivado: ¿este personaje está en favoritos? */
export function useIsFavorite(id: number) {
  return useAppState().favorites.some((fav) => fav.id === id);
}
