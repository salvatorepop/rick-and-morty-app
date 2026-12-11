import { useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { AppActionsContext, AppStateContext, type AppActions } from './AppContext';
import { appReducer, initialState, type AppState } from './appReducer';
import { loadFavorites, saveFavorites } from './favoritesStorage';

interface AppProviderProps {
  children: ReactNode;
  /** Permite inyectar un estado inicial (útil en pruebas). */
  initialStateOverride?: Partial<AppState>;
}

function init(override?: Partial<AppState>): AppState {
  return { ...initialState, favorites: loadFavorites(), ...override };
}

export function AppProvider({ children, initialStateOverride }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialStateOverride, init);

  useEffect(() => {
    saveFavorites(state.favorites);
  }, [state.favorites]);

  const actions = useMemo<AppActions>(
    () => ({
      changeView: (view) => dispatch({ type: 'view/changed', view }),
      changeSearchTerm: (searchTerm) => dispatch({ type: 'search/changed', searchTerm }),
      changePage: (page) => dispatch({ type: 'page/changed', page }),
      toggleFavorite: (character) => dispatch({ type: 'favorites/toggled', character }),
      removeFavorite: (id) => dispatch({ type: 'favorites/removed', id }),
      openDetail: (character) => dispatch({ type: 'detail/opened', character }),
      closeDetail: () => dispatch({ type: 'detail/closed' }),
    }),
    [],
  );

  return (
    <AppActionsContext.Provider value={actions}>
      <AppStateContext.Provider value={state}>{children}</AppStateContext.Provider>
    </AppActionsContext.Provider>
  );
}
