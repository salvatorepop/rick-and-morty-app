import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('no se muestra si solo hay una página', () => {
    render(<Pagination currentPage={1} totalPages={1} onPageChange={vi.fn()} />);
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('marca la página actual y deshabilita "anterior" en la primera', () => {
    render(<Pagination currentPage={1} totalPages={42} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página 1' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
  });

  it('notifica la página elegida', async () => {
    const onPageChange = vi.fn();
    const user = userEvent.setup();
    render(<Pagination currentPage={1} totalPages={42} onPageChange={onPageChange} />);

    await user.click(screen.getByRole('button', { name: 'Página 42' }));
    await user.click(screen.getByRole('button', { name: 'Página siguiente' }));

    expect(onPageChange).toHaveBeenNthCalledWith(1, 42);
    expect(onPageChange).toHaveBeenNthCalledWith(2, 2);
  });
});
