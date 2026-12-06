# Catálogo de Livros — Harry Potter

Aplicação React que consome a [PotterAPI](https://github.com/fedeperin/potterapi), lista os livros da saga Harry Potter e mostra os detalhes do livro selecionado. Desenvolvida para a disciplina **Frontend Frameworks** (Lista de Exercícios 2).

## Funcionalidades

- Botão **Buscar Livros**: a API só é consultada depois do clique, nunca automaticamente.
- Requisição `GET` com `fetch()`, verificação de `response.ok` e conversão com `response.json()`.
- Mensagem `Carregando livros...` durante a consulta; o botão fica desabilitado para evitar chamadas repetidas.
- Mensagens de erro compreensíveis para falha de rede e para respostas HTTP sem sucesso, com o botão **Tentar novamente**.
- Lista gerada dinamicamente com `map()`, mostrando só o título e o ano de publicação. A `key` é o campo `number` da API.
- Card de detalhes com título, ano, descrição, número de páginas e capa. Ele é atualizado ao selecionar outro livro, sem recarregar a página.
- Orientação `Selecione um livro para visualizar os detalhes.` antes da seleção.
- Capa ausente ou que não carrega é substituída por uma imagem alternativa, sem quebrar a interface; a imagem mantém as proporções.

### Desafios complementares implementados

- Botão **Limpar seleção**.
- Mensagem específica para lista vazia e para filtro sem resultados.
- Animação discreta ao abrir o card (desativada se o sistema pedir movimento reduzido).
- Ordenação por ano (crescente ou decrescente) e por título.
- Campo para filtrar os livros carregados pelo título.
- Seleção do idioma da API (inglês ou português).

### Extras

- Layout responsivo: duas colunas no desktop e uma no celular, com rolagem automática até o card ao selecionar um livro.
- Tema claro e escuro automático.
- Destaque do livro selecionado na lista e foco visível para navegação por teclado.

## Tecnologias

- React 19 (`useState`, `useRef`)
- JavaScript (ES2022+) e JSX
- CSS
- Fetch API
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior (inclui o npm)
- Conexão com a internet (os dados vêm da PotterAPI)

## Como executar

```bash
# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Abra no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

Outros comandos:

```bash
npm run build    # gera a versão de produção em dist/
npm run preview  # serve a versão de produção localmente
npm run lint     # verifica o código com o oxlint
```

## API utilizada

| Item | Valor |
| --- | --- |
| Documentação | https://github.com/fedeperin/potterapi |
| Endpoint (inglês) | `https://potterapi-fedeperin.vercel.app/en/books` |
| Endpoint (português) | `https://potterapi-fedeperin.vercel.app/pt/books` |
| Método | `GET` |
| Campos usados | `number`, `title`, `originalTitle`, `releaseDate`, `description`, `pages`, `cover` |

O campo `releaseDate` chega no formato `"Jun 26, 1997"`. O ano é extraído procurando os quatro dígitos, sem depender de como cada navegador interpreta esse formato de data.

## Estrutura

```
src/
├── components/
│   ├── BookList/        # lista (recebe books e onSelectBook por props)
│   ├── BookItem/        # item clicável: título e ano
│   ├── BookDetails/     # card com capa e detalhes
│   └── ListControls/    # filtro por título e ordenação
├── services/
│   └── potterApi.js     # fetch, response.ok, response.json e tratamento de erros
├── utils/
│   └── books.js         # ano de publicação, id estável, filtro e ordenação
├── App.jsx              # estados compartilhados entre lista e detalhes
├── App.css
└── main.jsx
```

## Como testar

| Teste | Resultado esperado |
| --- | --- |
| Abrir a aplicação | Título e botão, sem consulta automática |
| Clicar em **Buscar Livros** | Consulta à API e mensagem `Carregando livros...` |
| Aguardar a resposta | Lista com título e ano de cada livro |
| Selecionar um livro | Card com detalhes e capa |
| Selecionar outro livro | Card atualizado |
| Simular falha de rede (DevTools → Network → Offline) e clicar no botão | Mensagem de erro |
| Clicar durante o carregamento | Botão desabilitado |
| Livro sem capa (ou capa que não carrega) | Imagem alternativa; a interface continua funcionando |

## Estudante

**Nome completo:** _Davi Henrique  - 24009979_
