export const ELLIPSIS = 'ellipsis' as const;
export type PageItem = number | typeof ELLIPSIS;

/**
 * Calcula qué botones mostrar en la paginación, p. ej. con 42 páginas:
 *   página 1  -> [1, 2, …, 42]
 *   página 20 -> [1, …, 19, 20, 21, …, 42]
 *
 * Siempre muestra la primera y la última página, la actual y `siblings`
 * páginas a cada lado. Los huecos se representan con ELLIPSIS.
 */
export function getPageRange(currentPage: number, totalPages: number, siblings = 1): PageItem[] {
  if (totalPages <= 0) return [];

  // Si caben todas (primera + última + actual + hermanos + 2 elipsis), no recortamos.
  const maxVisible = siblings * 2 + 5;
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const start = Math.max(2, currentPage - siblings);
  const end = Math.min(totalPages - 1, currentPage + siblings);

  const items: PageItem[] = [1];
  if (start > 2) items.push(ELLIPSIS);
  for (let page = start; page <= end; page++) items.push(page);
  if (end < totalPages - 1) items.push(ELLIPSIS);
  items.push(totalPages);

  return items;
}

/** Pagina un arreglo en memoria (lo usamos para la lista de favoritos). */
export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
