# API de Filmes e Séries

API REST simples criada com **Node.js** e **Express** para gerenciar um catálogo básico de filmes e séries. Os dados são armazenados **apenas em memória** (arrays), sendo ideal para aprendizado e prototipagem.

Projeto criado com foco em prática de rotas HTTP (**GET / POST**), uso de **parâmetros de rota (`:id`)**, leitura do **corpo da requisição (`req.body`)**, uso do **middleware `express.json()`**, respostas em **JSON e texto**, além de execução em **modo desenvolvimento com auto-reload (`node --watch`)**.

---

## Tecnologias

- **Node.js** ≥ 18 (recomendado)  
- **Express** ^5.2.1  
- **JavaScript (CommonJS)**  

---

## Estrutura do projeto

api-filmes/
├── server.js ← arquivo principal (ou index.js, dependendo do nome que você usou)
├── package.json
└── node_modules/ (gerado após instalar as dependências)


---

## Instalação

1. Clone ou baixe este repositório  
2. Entre na pasta do projeto  
3. Instale as dependências:

```bash
npm install
```

## Scripts disponíveis

No arquivo package.json:

"scripts": {
  "dev": "node --watch server.js"
}

## Como executar

npm run dev

O servidor inicia na porta 3000:

Servidor rodando na porta http://localhost:3000

Rotas da API
Raiz

GET /
Retorna:

API de filmes

| Método | Endpoint    | Descrição              | Corpo (body) esperado                    |
| ------ | ----------- | ---------------------- | ---------------------------------------- |
| GET    | /filmes     | Lista todos os filmes  | —                                        |
| GET    | /filmes/:id | Busca um filme pelo ID | —                                        |
| POST   | /filmes     | Cadastra um novo filme | `{ "titulo": string, "genero": string }` |

Exemplo de corpo para POST /filmes

{
  "titulo": "Duna: Parte Dois",
  "genero": "Ficção Científica"
}

## Series

| Método | Endpoint    | Descrição               | Corpo (body) esperado                    |
| ------ | ----------- | ----------------------- | ---------------------------------------- |
| GET    | /series     | Lista todas as séries   | —                                        |
| GET    | /series/:id | Busca uma série pelo ID | —                                        |
| POST   | /series     | Cadastra uma nova série | `{ "titulo": string, "genero": string }` |

Exemplo de corpo para POST /series

{
  "titulo": "The Last of Us",
  "genero": "Drama / Pós-apocalíptico"
}

Observações importantes

- Objetivo: Projeto acadêmico para fins didáticos.

- Dados em memória: tudo é perdido ao reiniciar o servidor.

- Geração de ID: feita de forma simples (array.length + 1), o que não é seguro em produção ou com múltiplas requisições simultâneas.

- Express 5.x: versão ainda em fase de estabilização (2025–2026). Em produção, considere usar a versão 4.x por enquanto.

