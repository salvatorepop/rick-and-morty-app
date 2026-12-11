import styles from './App.module.css';
import { CharacterDetailModal } from './components/characters/CharacterDetailModal/CharacterDetailModal';
import { Header } from './components/layout/Header/Header';
import { useAppState } from './store/useAppStore';
import { AllCharactersView } from './views/AllCharactersView';
import { FavoritesView } from './views/FavoritesView';

export function App() {
  const { view } = useAppState();

  return (
    <div className={styles.app}>
      <Header />
      <main>{view === 'favorites' ? <FavoritesView /> : <AllCharactersView />}</main>
      <CharacterDetailModal />
    </div>
  );
}
