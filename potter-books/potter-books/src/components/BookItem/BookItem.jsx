import { getReleaseYear } from '../../utils/books';
import './BookItem.css';

/** Um item da lista: mostra somente o título e o ano de publicação. */
function BookItem({ book, isSelected, onSelect }) {
  const year = getReleaseYear(book);

  return (
    <li>
      <button
        type="button"
        className={`book-item${isSelected ? ' book-item--selected' : ''}`}
        onClick={() => onSelect(book)}
        aria-pressed={isSelected}
      >
        <strong className="book-item__title">{book.title ?? 'Título indisponível'}</strong>
        <span className="book-item__year">{year ?? '—'}</span>
      </button>
    </li>
  );
}

export default BookItem;
