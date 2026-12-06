/**
 * Extrai o ano de publicação de releaseDate.
 * A API retorna datas como "Jun 26, 1997"; procurar 4 dígitos é mais robusto
 * do que depender de como cada navegador interpreta esse formato em new Date().
 * @returns {number | null}
 */
export function getReleaseYear(book) {
  const match = String(book?.releaseDate ?? '').match(/\d{4}/);
  return match ? Number(match[0]) : null;
}

/** Identificador estável para usar como key (number é único na API). */
export function getBookId(book) {
  return book.number ?? book.index ?? book.title;
}

export const SORT_OPTIONS = [
  { value: 'api', label: 'Ordem da API' },
  { value: 'year-asc', label: 'Ano (mais antigo)' },
  { value: 'year-desc', label: 'Ano (mais recente)' },
  { value: 'title', label: 'Título (A–Z)' },
];

/** Filtra pelo título e ordena, sem modificar o array original. */
export function filterAndSortBooks(books, query, sort) {
  const term = query.trim().toLocaleLowerCase();
  const filtered = term
    ? books.filter((book) => String(book.title ?? '').toLocaleLowerCase().includes(term))
    : books.slice();

  switch (sort) {
    case 'year-asc':
      return filtered.sort((a, b) => (getReleaseYear(a) ?? 0) - (getReleaseYear(b) ?? 0));
    case 'year-desc':
      return filtered.sort((a, b) => (getReleaseYear(b) ?? 0) - (getReleaseYear(a) ?? 0));
    case 'title':
      return filtered.sort((a, b) => String(a.title).localeCompare(String(b.title), 'pt-BR'));
    default:
      return filtered;
  }
}
