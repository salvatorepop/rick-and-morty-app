import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { rick } from '../../../test/fixtures';
import { CharacterCard } from './CharacterCard';

function setup(isFavorite = false) {
  const onSelect = vi.fn();
  const onToggleFavorite = vi.fn();
  render(
    <CharacterCard
      character={rick}
      isFavorite={isFavorite}
      onSelect={onSelect}
      onToggleFavorite={onToggleFavorite}
    />,
  );
  return { onSelect, onToggleFavorite, user: userEvent.setup() };
}

describe('CharacterCard', () => {
  it('muestra el nombre y la imagen del personaje', () => {
    setup();
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ver detalles de rick/i })).toContainElement(
      screen.getByRole('presentation'),
    );
  });

  it('abre el detalle al hacer clic en la tarjeta', async () => {
    const { onSelect, onToggleFavorite, user } = setup();
    await user.click(screen.getByRole('button', { name: /ver detalles/i }));
    expect(onSelect).toHaveBeenCalledWith(rick);
    expect(onToggleFavorite).not.toHaveBeenCalled();
  });

  it('marca como favorito sin abrir el detalle', async () => {
    const { onSelect, onToggleFavorite, user } = setup();
    await user.click(screen.getByRole('button', { name: /agregar a rick sanchez a favoritos/i }));
    expect(onToggleFavorite).toHaveBeenCalledWith(rick);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('refleja el estado de favorito en el botón', () => {
    setup(true);
    const button = screen.getByRole('button', { name: /quitar a rick sanchez de favoritos/i });
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });
});
