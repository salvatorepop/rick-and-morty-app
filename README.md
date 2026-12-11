# Rick and Morty · Base de datos de personajes

Aplicación web que consume la [Rick and Morty API](https://rickandmortyapi.com/) para listar personajes, ver su detalle en un modal y gestionar una lista de favoritos.

## Funcionalidades

**Obligatorias**

- ✅ Lista de personajes obtenida de `GET /character` (primeros 20 al cargar).
- ✅ Modal de detalle al hacer clic en un personaje (estado, género, especie, origen, ubicación).
- ✅ Botón para añadir / quitar de favoritos en cada tarjeta.
- ✅ Sección "Mis favoritos" con modal de detalle y opción de eliminar.

**Deseables**

- ✅ **Paginación** por las 42 páginas de la API (y paginación en memoria para favoritos).
- ✅ **Buscador en tiempo real** por nombre (con _debounce_ contra la API; filtrado instantáneo en favoritos).
- ✅ **Arquitectura de componentes** modular y reutilizable.
- ✅ **Estado global** con Context API + `useReducer`.
- ✅ **Pruebas unitarias y de integración** con Vitest + Testing Library (38 pruebas, ~92 % de cobertura).

**Extras**

- Favoritos persistidos en `localStorage` (sobreviven a una recarga).
- Estados de carga (esqueleto), error (con "Reintentar") y vacío.
- Accesibilidad: HTML semántico, navegación con teclado, modal accesible, etiquetas ARIA.
- Diseño responsivo (4 → 3 → 2 columnas).
- Integración continua con GitHub Actions (lint, tipos, build y pruebas).

## Cómo ejecutarlo

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script               | Qué hace                                    |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Servidor de desarrollo                      |
| `npm run build`      | Verifica tipos y genera el build en `dist/` |
| `npm run preview`    | Sirve el build de producción                |
| `npm test`           | Ejecuta las pruebas una vez                 |
| `npm run test:watch` | Pruebas en modo observador                  |
| `npm run coverage`   | Pruebas con reporte de cobertura            |
| `npm run lint`       | Linter (oxlint)                             |
| `npm run format`     | Formatea con Prettier                       |

## Stack

| Herramienta                  | Por qué                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + TypeScript**    | Componentes declarativos y tipado del contrato de la API: si la forma de los datos cambia, el compilador avisa.                                                     |
| **Vite**                     | Arranque y recarga casi instantáneos, build optimizado.                                                                                                             |
| **Context API + useReducer** | Suficiente para el tamaño de la app, sin dependencias extra. Se puede explicar en una línea: _"acciones → reducer puro → nuevo estado"_, el mismo modelo que Redux. |
| **CSS Modules**              | Estilos con alcance local por componente (sin colisiones de clases) y tokens de diseño en variables CSS.                                                            |
| **Vitest + Testing Library** | Pruebas rápidas, integradas con Vite, que prueban el comportamiento como lo ve el usuario.                                                                          |

## Arquitectura

```
src/
├── api/                 # Comunicación con la API (única capa que hace fetch)
├── types/               # Tipos del dominio (Character, PageInfo…)
├── store/               # Estado global: reducer, provider, hooks y persistencia
├── hooks/               # Lógica reutilizable (useCharacters, useDebounce)
├── utils/               # Funciones puras (cálculo de paginación)
├── components/
│   ├── ui/              # Componentes genéricos sin lógica de negocio
│   │                    #   (Modal, Badge, Pagination, SearchInput)
│   ├── characters/      # Componentes del dominio (CharacterCard, CharacterGrid,
│   │                    #   CharacterDetail, CharacterDetailModal, FavoriteButton)
│   ├── feedback/        # Estados de carga, error y vacío
│   ├── layout/          # Header
│   └── icons/           # Iconos SVG en línea
├── views/               # Pantallas: AllCharactersView y FavoritesView
├── test/                # Configuración y utilidades de pruebas
├── App.tsx              # Composición de la app
└── main.tsx             # Punto de entrada
```

Cada componente vive en su carpeta junto con sus estilos y su prueba (_colocation_): todo lo que hay que tocar para cambiar un componente está en un solo lugar.

### Capas y flujo de datos

```mermaid
flowchart LR
    API[(Rick and Morty API)] --> charactersApi[api/charactersApi]
    charactersApi --> useCharacters[hooks/useCharacters]
    useCharacters --> AllView[views/AllCharactersView]
    Store[(store · useReducer)] --> AllView
    Store --> FavView[views/FavoritesView]
    AllView --> Grid[CharacterGrid]
    FavView --> Grid
    Grid --> Card[CharacterCard]
    Card -- toggleFavorite / openDetail --> Store
    Store --> Modal[CharacterDetailModal]
    Store <--> LS[(localStorage)]
```

1. **`api/`** es la única capa que sabe la URL y el formato de la API. Si mañana cambia, solo se toca este archivo.
2. **`hooks/useCharacters`** maneja el ciclo de la petición: carga, error, reintento y **cancelación** con `AbortController` (si el usuario cambia de página rápido, la respuesta vieja nunca pisa a la nueva).
3. **`store/`** guarda el estado de la aplicación: vista activa, término de búsqueda, página, favoritos y personaje seleccionado.
4. **`views/`** combinan el estado y los datos para decidir qué mostrar.
5. **`components/`** pintan la UI.

## Decisiones técnicas (y por qué)

**Componentes presentacionales vs. conectados.** `CharacterCard`, `Modal`, `Pagination`, `Badge` y `SearchInput` reciben todo por _props_ y no conocen el store: son reutilizables y fáciles de probar. `CharacterGrid`, `CharacterDetailModal` y `Header` son los que se conectan al estado global. Así, la misma tarjeta y la misma cuadrícula sirven en la lista principal y en favoritos.

**Estado del servidor vs. estado de la app.** Los personajes de la API se piden con un hook (son datos remotos y cambian con la página o la búsqueda). Lo que es de la aplicación (favoritos, vista, búsqueda, página, modal) vive en el store global.

**Reducer puro.** Toda la lógica de cambios de estado está en `appReducer`, una función pura que se prueba sin renderizar nada. Las acciones siguen el formato `dominio/evento` (`favorites/toggled`, `search/changed`).

**Dos contextos (estado y acciones).** Las acciones están memorizadas y viven en un contexto separado, por lo que los componentes que solo disparan acciones no se vuelven a renderizar cuando cambia el estado.

**Búsqueda con _debounce_.** En la lista principal se espera 400 ms desde la última tecla antes de llamar a la API, para no lanzar una petición por cada letra. Al buscar, la paginación vuelve a la página 1. La API responde `404` cuando no hay coincidencias; `charactersApi` lo traduce a una lista vacía para mostrar "Sin resultados" en lugar de un error.

**Favoritos en memoria + `localStorage`.** Se guarda el personaje completo, así la sección de favoritos no necesita volver a pedir datos a la API y funciona con búsqueda y paginación en memoria.

**Estado de carga derivado.** `useCharacters` no tiene un `isLoading` manual: si la última respuesta guardada no corresponde a la petición actual, está cargando. Esto evita estados inconsistentes (y cumple la regla de no hacer `setState` síncrono dentro de un efecto).

**Accesibilidad.**

- El botón que abre el detalle y el de favorito son hermanos, no anidados (anidar botones es HTML inválido y rompe el teclado).
- El modal usa `role="dialog"`, `aria-modal` y `aria-labelledby`; cierra con Escape, con el botón o al hacer clic en el fondo; mueve el foco al abrir y lo devuelve al cerrar; bloquea el scroll de la página.
- Botones de favorito con `aria-pressed` y etiqueta descriptiva ("Agregar a Rick Sanchez a favoritos").
- Paginación con `aria-current="page"`.
- Respeta `prefers-reduced-motion`.

**Rendimiento.** Imágenes con `loading="lazy"` y dimensiones fijas (evita saltos de diseño), `CharacterCard` memorizada con `React.memo` y búsqueda de favoritos en O(1) con un `Set`.

## Pruebas

```bash
npm test
npm run coverage
```

| Archivo                     | Qué cubre                                                                                          |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `utils/pagination.test.ts`  | Cálculo de los botones de paginación y elipsis                                                     |
| `store/appReducer.test.ts`  | Todas las transiciones de estado e inmutabilidad                                                   |
| `api/charactersApi.test.ts` | URL construida, búsqueda vacía, 404 como lista vacía, errores                                      |
| `hooks/useDebounce.test.ts` | Que el valor solo cambia al dejar de escribir                                                      |
| `CharacterCard.test.tsx`    | Render, abrir detalle y favorito sin interferir entre sí                                           |
| `Modal.test.tsx`            | Accesibilidad, foco y las tres formas de cerrar                                                    |
| `Pagination.test.tsx`       | Página actual, botones deshabilitados y navegación                                                 |
| `FavoritesView.test.tsx`    | Estado vacío, filtrado y eliminación                                                               |
| `App.test.tsx`              | Integración: carga de 20 personajes, modal, favoritos persistidos, búsqueda y reintento ante error |

Las pruebas consultan la UI por rol y texto accesible (como lo haría un usuario o un lector de pantalla), no por clases CSS. La API se simula con `vi.spyOn(fetch)`, así que no dependen de la red.

## Posibles mejoras

- **TanStack Query** para caché de peticiones (volver a una página ya visitada sería instantáneo) y reintentos automáticos.
- **Sincronizar página y búsqueda con la URL** (`?page=3&name=rick`) para poder compartir enlaces y usar el botón "atrás".
- **Pruebas E2E** con Playwright.
- **Trampa de foco** completa dentro del modal (Tab cíclico).
- Despliegue continuo en Vercel o Netlify (la integración continua ya está en `.github/workflows/ci.yml`: lint, tipos, build y pruebas en cada push y PR).
