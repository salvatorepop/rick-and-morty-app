import type { Character } from '../types/character';

export const FAVORITES_STORAGE_KEY = 'rick-and-morty:favorites';

/**
 * Persistimos los favoritos en localStorage para que sobrevivan a una recarga.
 * Guardamos el personaje completo para poder pintar la sección de favoritos
 * sin volver a pedirlos a la API.
 */
export function loadFavorites(): Character[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Character[]) : [];
  } catch {
    // Datos corruptos o storage no disponible (modo privado): empezamos vacío.
    return [];
  }
}

export function saveFavorites(favorites: Character[]): void {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Si no se puede escribir, la app sigue funcionando en memoria.
  }
}
