import { useState } from 'react';
import { getReleaseYear } from '../../utils/books';
import './BookDetails.css';

/**
 * Card com os detalhes do livro selecionado.
 * O App renderiza este componente com key igual ao id do livro, então o estado
 * de erro da imagem é reiniciado (e a animação repetida) a cada nova seleção.
 */
function BookDetails({ book, onClear }) {
  const [coverFailed, setCoverFailed] = useState(false);

  if (!book) {
    return (
      <div className="book-details__placeholder">
        <span aria-hidden="true">📖</span>
        <p>Selecione um livro para visualizar os detalhes.</p>
      </div>
    );
  }

  const year = getReleaseYear(book);
  const hasCover = Boolean(book.cover) && !coverFailed;

  return (
    <article className="book-card">
      <div className="book-card__cover">
        {hasCover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <div className="book-card__no-cover" role="img" aria-label="Capa indisponível">
            <span aria-hidden="true">⚡</span>
            <small>Capa indisponível</small>
          </div>
        )}
      </div>

      <div className="book-card__body">
        <h2>{book.title ?? 'Título indisponível'}</h2>
        {book.originalTitle && book.originalTitle !== book.title && (
          <p className="book-card__original">Título original: {book.originalTitle}</p>
        )}

        <dl className="book-card__facts">
          <div>
            <dt>Ano de publicação</dt>
            <dd>{year ?? 'Não informado'}</dd>
          </div>
          <div>
            <dt>Número de páginas</dt>
            <dd>{book.pages ?? 'Não informado'}</dd>
          </div>
        </dl>

        <p className="book-card__description">
          {book.description || 'Descrição não disponível para este livro.'}
        </p>

        <button type="button" className="btn btn--ghost" onClick={onClear}>
          Limpar seleção
        </button>
      </div>
    </article>
  );
}

export default BookDetails;
