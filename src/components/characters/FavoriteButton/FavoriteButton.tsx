import { StarIcon } from '../../icons/Icons';
import styles from './FavoriteButton.module.css';

interface FavoriteButtonProps {
  isFavorite: boolean;
  characterName: string;
  onToggle: () => void;
}

export function FavoriteButton({ isFavorite, characterName, onToggle }: FavoriteButtonProps) {
  const label = isFavorite
    ? `Quitar a ${characterName} de favoritos`
    : `Agregar a ${characterName} a favoritos`;

  return (
    <button
      type="button"
      className={`${styles.button} ${isFavorite ? styles.active : ''}`}
      onClick={onToggle}
      aria-pressed={isFavorite}
      aria-label={label}
      title={label}
    >
      <StarIcon filled={isFavorite} size={12} />
    </button>
  );
}
