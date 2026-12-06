import { useEffect, useRef, useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import ListControls from './components/ListControls/ListControls';
import { fetchBooks, LANGUAGES } from './services/potterApi';
import { filterAndSortBooks, getBookId } from './utils/books';
import './App.css';

function App() {
  // Estados compartilhados entre a lista e os detalhes.
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  // Desafios complementares: idioma, filtro e ordenação.
  const [language, setLanguage] = useState('en');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('api');

  const detailsRef = useRef(null);

  // A consulta acontece somente quando chamada por um evento (clique ou troca de idioma).
  async function buscarLivros(lang = language) {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const data = await fetchBooks(lang);
      setBooks(data);
    } catch (err) {
      setError(err.message || 'Ocorreu um erro inesperado.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  function handleLanguageChange(event) {
    const nextLanguage = event.target.value;
    setLanguage(nextLanguage);
    // Se a lista já foi carregada, recarrega no novo idioma.
    if (searched) buscarLivros(nextLanguage);
  }

  // Em telas estreitas o card fica abaixo da lista: depois que o novo card é
  // renderizado, rola a página até ele.
  useEffect(() => {
    if (selectedBook && window.matchMedia('(max-width: 860px)').matches) {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedBook]);

  const visibleBooks = filterAndSortBooks(books, query, sort);

  let listContent;
  if (loading) {
    listContent = (
      <p className="feedback feedback--loading" role="status">
        <span className="spinner" aria-hidden="true" />
        Carregando livros...
      </p>
    );
  } else if (error) {
    listContent = (
      <div className="feedback feedback--error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn btn--ghost" onClick={() => buscarLivros()}>
          Tentar novamente
        </button>
      </div>
    );
  } else if (!searched) {
    listContent = (
      <p className="feedback">
        Clique em <strong>Buscar Livros</strong> para carregar o catálogo.
      </p>
    );
  } else {
    listContent = (
      <>
        {books.length > 0 && (
          <ListControls
            query={query}
            onQueryChange={setQuery}
            sort={sort}
            onSortChange={setSort}
          />
        )}
        <BookList
          books={visibleBooks}
          selectedBook={selectedBook}
          onSelectBook={setSelectedBook}
          emptyMessage={
            books.length === 0
              ? 'A API não retornou nenhum livro.'
              : `Nenhum livro encontrado para “${query.trim()}”.`
          }
        />
      </>
    );
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Catálogo de Livros — Harry Potter</h1>
        <p className="app__subtitle">Dados da PotterAPI, carregados em tempo real.</p>

        <div className="app__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => buscarLivros()}
            disabled={loading}
          >
            {loading ? 'Buscando...' : 'Buscar Livros'}
          </button>

          <label className="field field--inline">
            <span className="field__label">Idioma da API</span>
            <select value={language} onChange={handleLanguageChange} disabled={loading}>
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="app__content">
        <section className="panel" aria-labelledby="list-title">
          <h2 id="list-title" className="panel__title">
            Livros
            {books.length > 0 && !loading && (
              <span className="panel__count">
                {visibleBooks.length} de {books.length}
              </span>
            )}
          </h2>
          {listContent}
        </section>

        <section className="panel" aria-labelledby="details-title" ref={detailsRef}>
          <h2 id="details-title" className="panel__title">
            Detalhes
          </h2>
          <BookDetails
            key={selectedBook ? getBookId(selectedBook) : 'empty'}
            book={selectedBook}
            onClear={() => setSelectedBook(null)}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
