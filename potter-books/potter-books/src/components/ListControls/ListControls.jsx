import { SORT_OPTIONS } from '../../utils/books';
import './ListControls.css';

/** Filtro por título e ordenação dos livros já carregados. */
function ListControls({ query, onQueryChange, sort, onSortChange }) {
  return (
    <div className="list-controls">
      <label className="field">
        <span className="field__label">Filtrar por título</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Ex.: Azkaban"
        />
      </label>

      <label className="field">
        <span className="field__label">Ordenar</span>
        <select value={sort} onChange={(event) => onSortChange(event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default ListControls;
