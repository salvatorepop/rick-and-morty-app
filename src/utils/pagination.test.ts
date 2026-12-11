import { describe, expect, it } from 'vitest';
import { ELLIPSIS, getPageRange, paginate } from './pagination';

describe('getPageRange', () => {
  it('devuelve un arreglo vacío si no hay páginas', () => {
    expect(getPageRange(1, 0)).toEqual([]);
  });

  it('muestra todas las páginas cuando son pocas', () => {
    expect(getPageRange(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('recorta el final cuando estamos al inicio', () => {
    expect(getPageRange(1, 42)).toEqual([1, 2, ELLIPSIS, 42]);
  });

  it('recorta ambos lados cuando estamos en medio', () => {
    expect(getPageRange(20, 42)).toEqual([1, ELLIPSIS, 19, 20, 21, ELLIPSIS, 42]);
  });

  it('recorta el inicio cuando estamos al final', () => {
    expect(getPageRange(42, 42)).toEqual([1, ELLIPSIS, 41, 42]);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 25 }, (_, i) => i + 1);

  it('devuelve los elementos de la página pedida', () => {
    expect(paginate(items, 1, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(paginate(items, 3, 10)).toEqual([21, 22, 23, 24, 25]);
  });
});
