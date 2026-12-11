import { useId } from 'react';
import { useAppActions, useAppState } from '../../../store/useAppStore';
import { Modal } from '../../ui/Modal/Modal';
import { CharacterDetail } from '../CharacterDetail/CharacterDetail';

/**
 * Une el Modal genérico con el detalle del personaje seleccionado en el
 * estado global. Se monta una sola vez en App y sirve para ambas vistas.
 */
export function CharacterDetailModal() {
  const { selectedCharacter } = useAppState();
  const { closeDetail } = useAppActions();
  const titleId = useId();

  return (
    <Modal isOpen={selectedCharacter !== null} onClose={closeDetail} labelledBy={titleId}>
      {selectedCharacter && <CharacterDetail character={selectedCharacter} titleId={titleId} />}
    </Modal>
  );
}
