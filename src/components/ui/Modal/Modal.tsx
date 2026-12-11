import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '../../icons/Icons';
import styles from './Modal.module.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** id del elemento que da nombre al diálogo (accesibilidad). */
  labelledBy: string;
  children: ReactNode;
}

/**
 * Modal genérico y accesible:
 * - Se renderiza en un portal sobre `document.body`.
 * - Cierra con Escape, con el botón "Cerrar" o al hacer clic en el fondo.
 * - Mueve el foco al abrir y lo devuelve al elemento previo al cerrar.
 * - Bloquea el scroll de la página mientras está abierto.
 */
export function Modal({ isOpen, onClose, labelledBy, children }: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className={styles.overlay}
      data-testid="modal-overlay"
      onClick={(event) => {
        // Solo cierra si el clic fue en el fondo, no dentro del contenido.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby={labelledBy} className={styles.dialog}>
        <button ref={closeButtonRef} type="button" className={styles.closeButton} onClick={onClose}>
          Cerrar <CloseIcon size={12} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
