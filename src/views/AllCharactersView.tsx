import { CharacterGrid } from '../components/characters/CharacterGrid/CharacterGrid';
import { SkeletonGrid } from '../components/feedback/SkeletonGrid/SkeletonGrid';
import { StatusMessage } from '../components/feedback/StatusMessage/StatusMessage';
import { Pagination } from '../components/ui/Pagination/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { useDebounce } from '../hooks/useDebounce';
import { useAppActions, useAppState } from '../store/useAppStore';
import styles from './View.module.css';

/** Vista principal: personajes desde la API, con búsqueda y paginación del servidor. */
export function AllCharactersView() {
  const { page, searchTerm } = useAppState();
  const { changePage } = useAppActions();
  const debouncedSearch = useDebounce(searchTerm, 400);
  const { data, status, error, retry } = useCharacters(page, debouncedSearch);

  const renderContent = () => {
    if (status === 'loading') return <SkeletonGrid />;

    if (status === 'error') {
      return (
        <StatusMessage
          role="alert"
          title="No pudimos cargar los personajes"
          description={error ?? undefined}
          action={
            <button type="button" className={styles.retryButton} onClick={retry}>
              Reintentar
            </button>
          }
        />
      );
    }

    if (!data || data.results.length === 0) {
      return (
        <StatusMessage
          title="Sin resultados"
          description={`No encontramos personajes que coincidan con “${debouncedSearch}”.`}
        />
      );
    }

    return <CharacterGrid characters={data.results} />;
  };

  const handlePageChange = (nextPage: number) => {
    changePage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="all-characters-title">
      <h2 id="all-characters-title" className="visually-hidden">
        Todos los personajes
      </h2>
      <div className={styles.panel}>{renderContent()}</div>
      {data && status !== 'error' && (
        <Pagination
          currentPage={page}
          totalPages={data.info.pages}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}
