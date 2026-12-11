import { useAppActions, useAppState } from '../../../store/useAppStore';
import { StarIcon } from '../../icons/Icons';
import { SearchInput } from '../../ui/SearchInput/SearchInput';
import styles from './Header.module.css';

export function Header() {
  const { view, searchTerm, favorites } = useAppState();
  const { changeView, changeSearchTerm } = useAppActions();
  const showingFavorites = view === 'favorites';

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Wubba lubba dub dub!</h1>
      <p className={styles.subtitle}>Base de datos de personajes de Rick y Morty</p>

      <div className={styles.toolbar}>
        <SearchInput
          value={searchTerm}
          onChange={changeSearchTerm}
          label={showingFavorites ? 'Buscar en mis favoritos' : 'Buscar personajes por nombre'}
        />

        <button
          type="button"
          className={styles.favoritesToggle}
          aria-pressed={showingFavorites}
          onClick={() => changeView(showingFavorites ? 'all' : 'favorites')}
        >
          <span className={styles.favoritesLabel}>
            Mis favoritos
            <span className={styles.count}>
              {favorites.length}
              <span className="visually-hidden"> guardados</span>
            </span>
          </span>
          <span className={styles.favoritesIcon}>
            <StarIcon filled={showingFavorites} size={16} />
          </span>
        </button>
      </div>
    </header>
  );
}
