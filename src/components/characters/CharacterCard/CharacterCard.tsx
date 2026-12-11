import { memo } from 'react';
import type { Character } from '../../../types/character';
import { FavoriteButton } from '../FavoriteButton/FavoriteButton';
import styles from './CharacterCard.module.css';

interface CharacterCardProps {
  character: Character;
  isFavorite: boolean;
  onSelect: (character: Character) => void;
  onToggleFavorite: (character: Character) => void;
}

/**
 * Tarjeta presentacional: recibe todo por props y no conoce el estado global,
 * por eso es fácil de reutilizar (lista principal y favoritos) y de probar.
 *
 * El botón que abre el detalle y el de favorito son hermanos, no anidados:
 * anidar botones es HTML inválido y rompe la navegación con teclado.
 */
function CharacterCardComponent({
  character,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: CharacterCardProps) {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.openButton}
        onClick={() => onSelect(character)}
        aria-label={`Ver detalles de ${character.name}`}
      >
        <img
          className={styles.image}
          src={character.image}
          alt=""
          width={300}
          height={300}
          loading="lazy"
          decoding="async"
        />
      </button>
      <div className={styles.footer}>
        <h3 className={styles.name} title={character.name}>
          {character.name}
        </h3>
        <FavoriteButton
          isFavorite={isFavorite}
          characterName={character.name}
          onToggle={() => onToggleFavorite(character)}
        />
      </div>
    </article>
  );
}

export const CharacterCard = memo(CharacterCardComponent);
