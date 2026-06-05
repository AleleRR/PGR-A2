# 🛋️ Sistema de Aluguel de Móveis — Front-end

Aplicação React que consome a API REST do projeto de Aluguel de Móveis.

## Como rodar

### 1. Suba o back-end primeiro

Entre na pasta `back` do projeto e rode:

```bash
npm install
node index.js
```

A API ficará disponível em `http://localhost:3000`.

### 2. Instale as dependências do front

```bash
npm install
```

### 3. Inicie o front

```bash
npm start
```

O front ficará disponível em `http://localhost:3001`.

---

## Estrutura do projeto

```
src/
├── pages/
│   ├── categoria/
│   │   ├── ListarCategorias.js   # Lista + exclusão de categorias
│   │   └── FormCategoria.js      # Cadastro e edição de categorias
│   └── aluguel/
│       ├── ListarAlugueis.js     # Lista + exclusão de aluguéis
│       └── FormAluguel.js        # Cadastro e edição de aluguéis
├── services/
│   └── api.js                    # Configuração do axios (baseURL)
├── App.js                        # Rotas e Navbar
└── index.js                      # Ponto de entrada
```

## Tecnologias utilizadas

- React 18 (Create React App)
- React Router Dom v6
- Axios
- Bootstrap 5
- Bootstrap Icons
