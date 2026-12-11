import type { ReactNode } from 'react';
import styles from './StatusMessage.module.css';

interface StatusMessageProps {
  title: string;
  description?: string;
  action?: ReactNode;
  /** `alert` para errores (se anuncia de inmediato), `status` para lo demás. */
  role?: 'status' | 'alert';
}

/** Mensaje para estados vacíos o de error. */
export function StatusMessage({ title, description, action, role = 'status' }: StatusMessageProps) {
  return (
    <div className={styles.message} role={role}>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action}
    </div>
  );
}
