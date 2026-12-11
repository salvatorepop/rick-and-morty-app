import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { morty, rick } from '../test/fixtures';
import { renderWithStore } from '../test/renderWithStore';
import { FavoritesView } from './FavoritesView';

describe('FavoritesView', () => {
  it('muestra un mensaje cuando no hay favoritos', () => {
    renderWithStore(<FavoritesView />, { initialState: { favorites: [] } });
    expect(screen.getByText('Aún no tienes favoritos')).toBeInTheDocument();
  });

  it('filtra los favoritos por nombre', () => {
    renderWithStore(<FavoritesView />, {
      initialState: { favorites: [rick, morty], searchTerm: 'mor' },
    });
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });

  it('permite eliminar un personaje de favoritos', async () => {
    const user = userEvent.setup();
    renderWithStore(<FavoritesView />, { initialState: { favorites: [rick, morty] } });

    await user.click(screen.getByRole('button', { name: /quitar a rick sanchez de favoritos/i }));

    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeInTheDocument();
  });
});
