import { useMemo } from 'react';
import { useAppActions, useAppState } from '../../../store/useAppStore';
import type { Character } from '../../../types/character';
import { CharacterCard } from '../CharacterCard/CharacterCard';
import styles from './CharacterGrid.module.css';

interface CharacterGridProps {
  characters: Character[];
}

/**
 * Contenedor de la cuadrícula: conecta las tarjetas con el estado global
 * (qué personajes son favoritos y las acciones). Se usa en ambas vistas.
 */
export function CharacterGrid({ characters }: CharacterGridProps) {
  const { favorites } = useAppState();
  const { openDetail, toggleFavorite } = useAppActions();

  // Set para consultar "¿es favorito?" en O(1) por tarjeta.
  const favoriteIds = useMemo(() => new Set(favorites.map((fav) => fav.id)), [favorites]);

  return (
    <ul className={styles.grid}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard
            character={character}
            isFavorite={favoriteIds.has(character.id)}
            onSelect={openDetail}
            onToggleFavorite={toggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}
