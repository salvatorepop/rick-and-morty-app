import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

function setup(isOpen = true) {
  const onClose = vi.fn();
  render(
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="title">
      <h2 id="title">Detalle</h2>
    </Modal>,
  );
  return { onClose, user: userEvent.setup() };
}

describe('Modal', () => {
  it('no renderiza nada cuando está cerrado', () => {
    setup(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('es un diálogo accesible con nombre y foco en "Cerrar"', () => {
    setup();
    expect(screen.getByRole('dialog', { name: 'Detalle' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cerrar/i })).toHaveFocus();
  });

  it('cierra con el botón, con Escape y al hacer clic en el fondo', async () => {
    const { onClose, user } = setup();

    await user.click(screen.getByRole('button', { name: /cerrar/i }));
    await user.keyboard('{Escape}');
    await user.click(screen.getByTestId('modal-overlay'));

    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('no cierra al hacer clic dentro del contenido', async () => {
    const { onClose, user } = setup();
    await user.click(screen.getByRole('heading', { name: 'Detalle' }));
    expect(onClose).not.toHaveBeenCalled();
  });
});
