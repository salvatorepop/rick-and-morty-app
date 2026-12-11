import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import { AppProvider } from '../store/AppProvider';
import type { AppState } from '../store/appReducer';

/** Renderiza un componente dentro del store global, con estado inicial opcional. */
export function renderWithStore(
  ui: ReactElement,
  { initialState, ...options }: { initialState?: Partial<AppState> } & RenderOptions = {},
) {
  return render(<AppProvider initialStateOverride={initialState}>{ui}</AppProvider>, options);
}
