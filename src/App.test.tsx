import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { FAVORITES_STORAGE_KEY } from './store/favoritesStorage';
import { createCharacter, createResponse } from './test/fixtures';
import { renderWithStore } from './test/renderWithStore';

const firstPage = Array.from({ length: 20 }, (_, i) => createCharacter({ id: i + 1 }));

/** Prueba de integración: recorre el flujo completo de la app. */
describe('App', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      async () => new Response(JSON.stringify(createResponse(firstPage, 42))),
    );
  });

  it('muestra los primeros 20 personajes de la API', async () => {
    renderWithStore(<App />);
    expect(await screen.findAllByRole('article')).toHaveLength(20);
    expect(screen.getByRole('button', { name: 'Página 42' })).toBeInTheDocument();
  });

  it('abre el modal con el detalle al hacer clic en un personaje', async () => {
    const user = userEvent.setup();
    renderWithStore(<App />);

    await user.click(await screen.findByRole('button', { name: 'Ver detalles de Personaje 3' }));

    const dialog = screen.getByRole('dialog', { name: 'Personaje 3' });
    expect(within(dialog).getByText('Alive')).toBeInTheDocument();
    expect(within(dialog).getByText('Citadel of Ricks')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('agrega un favorito, lo muestra en "Mis favoritos" y lo persiste', async () => {
    const user = userEvent.setup();
    renderWithStore(<App />);

    await user.click(
      await screen.findByRole('button', { name: 'Agregar a Personaje 5 a favoritos' }),
    );
    await user.click(screen.getByRole('button', { name: /mis favoritos/i }));

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByRole('heading', { name: 'Personaje 5' })).toBeInTheDocument();

    const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]');
    expect(stored).toHaveLength(1);
  });

  it('busca por nombre en la API', async () => {
    const user = userEvent.setup();
    renderWithStore(<App />);
    await screen.findAllByRole('article');

    await user.type(screen.getByRole('searchbox'), 'rick');

    await waitFor(() =>
      expect(fetch).toHaveBeenLastCalledWith(
        expect.stringContaining('name=rick'),
        expect.any(Object),
      ),
    );
  });

  it('muestra un error con opción de reintentar si la API falla', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('{}', { status: 500 }));
    const user = userEvent.setup();
    renderWithStore(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar');
    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByRole('article')).toHaveLength(20);
  });
});
