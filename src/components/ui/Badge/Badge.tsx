import styles from './Badge.module.css';

export type BadgeTone = 'status' | 'gender' | 'species' | 'origin' | 'location';

interface BadgeProps {
  label: string;
  value: string;
  tone: BadgeTone;
}

/** Etiqueta tipo "píldora" con formato `Etiqueta: valor`. */
export function Badge({ label, value, tone }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      <strong>{label}:</strong> {value}
    </span>
  );
}
