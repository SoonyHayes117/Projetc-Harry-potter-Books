import BookItem from '../BookItem/BookItem';
import { getBookId } from '../../utils/books';
import './BookList.css';

/** Renderiza dinamicamente a coleção recebida por props. */
function BookList({ books, selectedBook, onSelectBook, emptyMessage }) {
  if (books.length === 0) {
    return <p className="book-list__empty">{emptyMessage}</p>;
  }

  const selectedId = selectedBook ? getBookId(selectedBook) : null;

  return (
    <ul className="book-list">
      {books.map((book) => {
        const id = getBookId(book);
        return (
          <BookItem
            key={id}
            book={book}
            isSelected={id === selectedId}
            onSelect={onSelectBook}
          />
        );
      })}
    </ul>
  );
}

export default BookList;
