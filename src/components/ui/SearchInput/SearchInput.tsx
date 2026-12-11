import { useId } from 'react';
import { SearchIcon } from '../../icons/Icons';
import styles from './SearchInput.module.css';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

/** Input de búsqueda controlado; la lógica de filtrado vive fuera. */
export function SearchInput({
  value,
  onChange,
  placeholder = 'Buscar...',
  label = 'Buscar personajes por nombre',
}: SearchInputProps) {
  const id = useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <SearchIcon className={styles.icon} size={14} />
      <input
        id={id}
        type="search"
        className={styles.input}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
