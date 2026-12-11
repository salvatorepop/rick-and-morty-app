import { useMemo } from 'react';
import { CharacterGrid } from '../components/characters/CharacterGrid/CharacterGrid';
import { StatusMessage } from '../components/feedback/StatusMessage/StatusMessage';
import { Pagination } from '../components/ui/Pagination/Pagination';
import { useAppActions, useAppState } from '../store/useAppStore';
import { paginate } from '../utils/pagination';
import styles from './View.module.css';

export const FAVORITES_PAGE_SIZE = 20;

/**
 * Vista de favoritos: los datos ya están en el estado global, así que la
 * búsqueda y la paginación se resuelven en memoria, en tiempo real.
 */
export function FavoritesView() {
  const { favorites, searchTerm, page } = useAppState();
  const { changePage } = useAppActions();

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return term ? favorites.filter((fav) => fav.name.toLowerCase().includes(term)) : favorites;
  }, [favorites, searchTerm]);

  const totalPages = Math.ceil(filtered.length / FAVORITES_PAGE_SIZE);
  // Si se elimina el último favorito de una página, nos quedamos en la última válida.
  const currentPage = Math.min(page, Math.max(totalPages, 1));
  const visible = paginate(filtered, currentPage, FAVORITES_PAGE_SIZE);

  const renderContent = () => {
    if (favorites.length === 0) {
      return (
        <StatusMessage
          title="Aún no tienes favoritos"
          description="Marca la estrella de cualquier personaje para guardarlo aquí."
        />
      );
    }
    if (filtered.length === 0) {
      return (
        <StatusMessage
          title="Sin resultados"
          description={`Ninguno de tus favoritos coincide con “${searchTerm}”.`}
        />
      );
    }
    return <CharacterGrid characters={visible} />;
  };

  return (
    <section aria-labelledby="favorites-title">
      <h2 id="favorites-title" className="visually-hidden">
        Mis favoritos
      </h2>
      <div className={styles.panel}>{renderContent()}</div>
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={changePage} />
    </section>
  );
}
