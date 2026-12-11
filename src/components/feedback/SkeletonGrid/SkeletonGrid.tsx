import gridStyles from '../../characters/CharacterGrid/CharacterGrid.module.css';
import styles from './SkeletonGrid.module.css';

interface SkeletonGridProps {
  count?: number;
}

/**
 * Esqueleto de carga con la misma forma que la cuadrícula real, para que la
 * página no "salte" cuando llegan los datos.
 */
export function SkeletonGrid({ count = 20 }: SkeletonGridProps) {
  return (
    <div role="status" aria-live="polite">
      <span className="visually-hidden">Cargando personajes…</span>
      <ul className={gridStyles.grid} aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className={styles.card}>
            <div className={styles.image} />
            <div className={styles.text} />
          </li>
        ))}
      </ul>
    </div>
  );
}
