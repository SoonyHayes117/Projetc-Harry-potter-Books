const BASE_URL = 'https://potterapi-fedeperin.vercel.app';

export const LANGUAGES = [
  { code: 'en', label: 'Inglês' },
  { code: 'pt', label: 'Português' },
];

/**
 * Busca os livros na PotterAPI.
 * @param {'en' | 'pt'} lang idioma da API
 * @returns {Promise<Array>} lista de livros
 */
export async function fetchBooks(lang = 'en') {
  let response;
  try {
    response = await fetch(`${BASE_URL}/${lang}/books`);
  } catch {
    // fetch só rejeita em falhas de rede (sem conexão, DNS, CORS...).
    throw new Error('Não foi possível conectar à API. Verifique sua conexão e tente novamente.');
  }

  if (!response.ok) {
    throw new Error(`Falha ao consultar a API (HTTP ${response.status}). Tente novamente.`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('A API retornou um formato inesperado.');
  }

  return data;
}
