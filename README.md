# API de Tarefas

**Aluno(a):** Yohane Crepaldi Moreno

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

_(Sprint 2: uma linha para cada rota da API)_

| Método | Rota | O que faz | Status de sucesso |
| GET | /tarefas/:id | Busca uma tarefa pelo id | 200 |
| GET | /tarefas | Lista todas as tarefas | 200 |
| POST | /tarefas | Cadastra uma tarefa | 201 |
| PUT | /tarefas/:id | Substitui todos os dados de uma tarefa | 200 |
| PATCH | /tarefas/:id | Altera so os campos enviados de uma tarefa | 200 |
| DELETE | /tarefas/:id | Apaga uma tarefa | 204 |
| GET | /categorias | Lista todas as categorias | 200 |
| GET | /categorias/:id | Busca uma categoria pelo id | 200 |
| POST | /categorias | Cadastra uma categoria | 201 |
| PUSH | /categorias/:id | Altera o nome de uma catetgoria | 200 |
| PATCH | /categorias/:id | Altera o nome de uma catetgoria | 200 |
| DELETE | /categorias/:id | Apaga uma categoria (409 se ela tiver tarefas) | 204 |

## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto

**Quadro usado:** GitHub Projects 

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](gitprint1.inicio.png.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](print1-fim.png.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Bônus: 2 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](sprint2-inicio.png.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](sprint2-fim.png.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Sprint 2: 8 de 8 · Bônus: 2 de 5

## Reflexão final

- **O que aprendi:** aprendi a criar novos arquivos, mudar detalhes no código e acrescentar informações nele
- **O que foi mais difícil:** O que achei mais difícil foi achar os meus erros para arrumar
- **O que eu faria diferente:** teria prestado mais atenção
