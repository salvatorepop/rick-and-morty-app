import { describe, expect, it } from 'vitest';
import { morty, rick } from '../test/fixtures';
import { appReducer, initialState } from './appReducer';

describe('appReducer', () => {
  it('agrega un personaje a favoritos si no estaba', () => {
    const state = appReducer(initialState, { type: 'favorites/toggled', character: rick });
    expect(state.favorites).toEqual([rick]);
  });

  it('quita un personaje de favoritos si ya estaba', () => {
    const withRick = { ...initialState, favorites: [rick, morty] };
    const state = appReducer(withRick, { type: 'favorites/toggled', character: rick });
    expect(state.favorites).toEqual([morty]);
  });

  it('elimina un favorito por id', () => {
    const withBoth = { ...initialState, favorites: [rick, morty] };
    const state = appReducer(withBoth, { type: 'favorites/removed', id: morty.id });
    expect(state.favorites).toEqual([rick]);
  });

  it('regresa a la página 1 al buscar', () => {
    const onPage5 = { ...initialState, page: 5 };
    const state = appReducer(onPage5, { type: 'search/changed', searchTerm: 'rick' });
    expect(state).toMatchObject({ searchTerm: 'rick', page: 1 });
  });

  it('regresa a la página 1 al cambiar de vista', () => {
    const onPage3 = { ...initialState, page: 3 };
    const state = appReducer(onPage3, { type: 'view/changed', view: 'favorites' });
    expect(state).toMatchObject({ view: 'favorites', page: 1 });
  });

  it('nunca deja una página menor a 1', () => {
    const state = appReducer(initialState, { type: 'page/changed', page: 0 });
    expect(state.page).toBe(1);
  });

  it('abre y cierra el detalle', () => {
    const opened = appReducer(initialState, { type: 'detail/opened', character: rick });
    expect(opened.selectedCharacter).toBe(rick);
    expect(appReducer(opened, { type: 'detail/closed' }).selectedCharacter).toBeNull();
  });

  it('no modifica el estado original (inmutabilidad)', () => {
    const before = { ...initialState, favorites: [rick] };
    appReducer(before, { type: 'favorites/toggled', character: morty });
    expect(before.favorites).toEqual([rick]);
  });
});
