import type { Character } from '../../../types/character';
import { Badge } from '../../ui/Badge/Badge';
import styles from './CharacterDetail.module.css';

interface CharacterDetailProps {
  character: Character;
  titleId: string;
}

/** Contenido del modal de detalle: imagen, nombre y atributos en píldoras. */
export function CharacterDetail({ character, titleId }: CharacterDetailProps) {
  return (
    <div className={styles.detail}>
      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
      />
      <h2 id={titleId} className={styles.name}>
        {character.name}
      </h2>
      <div className={styles.badges}>
        <Badge tone="status" label="Estado" value={character.status} />
        <Badge tone="gender" label="Género" value={character.gender} />
        <Badge tone="species" label="Especie" value={character.species} />
        <Badge tone="origin" label="Origen" value={character.origin.name} />
        <Badge tone="location" label="Ubicación" value={character.location.name} />
      </div>
    </div>
  );
}
