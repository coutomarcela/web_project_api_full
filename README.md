# Around — aplicação full stack

Aplicação de compartilhamento de fotos construída com React e Node.js. Usuários podem criar uma conta, entrar, editar o perfil e interagir com cartões de fotos. O frontend consome uma API REST com autenticação JWT e persistência em MongoDB.

## Funcionalidades

- Cadastro, login e logout de usuários.
- Rotas protegidas e autenticação por token JWT.
- Listagem, criação e exclusão de cartões.
- Curtir e descurtir cartões.
- Edição de nome, descrição e avatar do perfil.
- Popups para formulários, mensagens e confirmação de exclusão.

## Tecnologias

- **Frontend:** React, React Router, Vite e CSS.
- **Backend:** Node.js, Express, Mongoose, Celebrate/Joi e JWT.
- **Banco de dados:** MongoDB.

## Estrutura

```text
backend/    API Express, rotas, controllers, middlewares e modelos
frontend/   aplicação React e estilos
```

## Pré-requisitos

- Node.js e npm.
- Uma instância MongoDB local ou um cluster MongoDB acessível.

## Configuração local

### 1. Backend

No diretório `backend`, instale as dependências:

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro de `backend/`:

```env
DB_URL=mongodb://127.0.0.1:27017/around
JWT_SECRET=uma-chave-secreta-forte
PORT=3001
CLIENT_URL=http://localhost:3000
```

`PORT` é opcional e, se omitido, o servidor usa `3001`. `DB_URL`, `JWT_SECRET` e `CLIENT_URL` devem ser configurados para o ambiente utilizado.

Inicie a API:

```bash
npm run dev
```

Para iniciar sem Nodemon, use `npm start`.

### 2. Frontend

Em outro terminal, instale as dependências:

```bash
cd frontend
npm install
```

Crie `frontend/.env.local` e informe a URL base da API:

```env
VITE_API_URL=http://localhost:3001
```

Inicie a aplicação:

```bash
npm run dev
```

O Vite serve o frontend em `http://localhost:3000`. Para gerar uma versão de produção, execute `npm run build`; para visualizá-la localmente, use `npm run preview`.

> Não versionar arquivos `.env` nem incluir neles credenciais reais.

## Rotas principais da API

As rotas autenticadas esperam um token JWT no cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| `POST` | `/users/register` | Público | Cadastra um usuário |
| `POST` | `/users/login` | Público | Autentica e retorna um token |
| `GET` | `/users/me` | Autenticado | Retorna os dados do usuário atual |
| `PATCH` | `/users/me` | Autenticado | Atualiza nome e descrição |
| `PATCH` | `/users/me/avatar` | Autenticado | Atualiza o avatar |
| `GET` | `/cards` | Público | Lista os cartões |
| `POST` | `/cards` | Autenticado | Cria um cartão |
| `DELETE` | `/cards/:cardId` | Autenticado | Exclui um cartão do próprio usuário |
| `PUT` | `/cards/:cardId/likes` | Autenticado | Curte um cartão |
| `DELETE` | `/cards/:cardId/likes` | Autenticado | Remove a curtida |

## Scripts disponíveis

### Backend

- `npm run dev` — inicia o servidor com Nodemon.
- `npm start` — inicia o servidor com Node.js.
- `npm run lint` — executa o ESLint.

### Frontend

- `npm run dev` — inicia o servidor de desenvolvimento.
- `npm run build` — gera os arquivos de produção em `frontend/dist`.
- `npm run preview` — serve localmente a versão de produção.
- `npm run lint` — executa o Oxlint.
