# ✅ Todo List com Vue.js

![Vue.js](https://img.shields.io/badge/Vue.js_3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-f7d336?style=for-the-badge&logoColor=black)
![Vue Router](https://img.shields.io/badge/Vue_Router-35495e?style=for-the-badge&logo=vuedotjs&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6e9f18?style=for-the-badge&logo=vitest&logoColor=white)
![json-server](https://img.shields.io/badge/json--server-555555?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js_20.19+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

> **Projeto Final** · Curso de Análise e Desenvolvimento de Sistemas · FGV
> Autor: **Vinicius da Costa Chaves** · [GitHub @Viny2106](https://github.com/Viny2106)

Aplicação de gerenciamento de tarefas construída com **Vue 3 + TypeScript**, com estado centralizado no **Pinia**, navegação com **Vue Router**, testes unitários com **Vitest** e uma API REST simulada com **json-server**.

---

## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Como rodar o projeto](#-como-rodar-o-projeto)
- [Scripts disponíveis](#-scripts-disponíveis)
- [Arquitetura](#-arquitetura)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [API REST (json-server)](#-api-rest-json-server)
- [Testes](#-testes)
- [Requisitos do enunciado × implementação](#-requisitos-do-enunciado--implementação)
- [Decisões técnicas](#-decisões-técnicas)

---

## ✨ Funcionalidades

| | Funcionalidade | Onde está |
|---|---|---|
| ➕ | Criar tarefas (botão **Adicionar** ou tecla **Enter**) | `TodoList.vue` + `addTodo` |
| ☑️ | Marcar e desmarcar tarefas como concluídas | `TodoList.vue` + `toggleTodoCompletion` |
| 🗑️ | Excluir tarefas (botão **Excluir**) | `TodoList.vue` + `deleteTodo` |
| 📋 | Listar todas as tarefas salvas | `TodoList.vue` + `fetchTodos` |
| 👤 | Página de perfil com dados do usuário | `UserProfile.vue` |
| 📊 | Estatísticas reais: total, concluídas, pendentes e barra de progresso | `UserProfile.vue` + getters da store |
| ⏳ | Mensagens de carregamento, lista vazia e erro | `TodoList.vue` e `UserProfile.vue` |
| 🧭 | Navegação sem recarregar a página; endereço inválido volta para a lista | `router/index.ts` |
| 💾 | Dados persistidos em `db.json` (sobrevivem ao recarregar a página) | json-server |
| 📱 | Layout responsivo para celular | `@media` nos componentes |

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- **Node.js 20.19 ou mais recente** (exigido pelo Vite). Confira com:
  ```bash
  node -v
  ```
- **npm** (já vem com o Node)
- **Git**

### Passo a passo

**1. Clone o repositório e entre na pasta**

```bash
git clone https://github.com/Viny2106/todo-list-vue.git
cd todo-list-vue
```

**2. Instale as dependências**

```bash
npm install
```

**3. Rode o site e a API ao mesmo tempo**

```bash
npm run dev:all
```

**4. Abra no navegador**

| O quê | Endereço |
|---|---|
| 🖥️ Aplicação | http://localhost:5173 |
| 🗄️ API (dados) | http://localhost:3000/todos |

Para parar os dois servidores: **Ctrl + C** no Terminal.

> [!TIP]
> O `dev:all` usa o **concurrently** para rodar o Vite e o json-server no mesmo Terminal. As mensagens aparecem com os prefixos `[0]` (site) e `[1]` (API).

> [!WARNING]
> Se a tela mostrar **"Failed to fetch"**, o json-server não está rodando. Pare com Ctrl + C e rode `npm run dev:all` de novo.

---

## 📜 Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia só o site (Vite) em `localhost:5173` |
| `npm run server` | Inicia só a API (json-server) em `localhost:3000` |
| `npm run dev:all` | Inicia os dois juntos |
| `npm run test:unit` | Roda os testes unitários (aperte `q` para sair) |
| `npm run build` | Verifica os tipos e gera a versão final em `dist/` |
| `npm run format` | Formata o código com o Prettier |

---

## 🏗️ Arquitetura

Os componentes **nunca falam direto com a API**: todo pedido passa pela store, e a tela só muda depois que a API confirma.

```mermaid
flowchart LR
    A["🖥️ TodoList.vue<br/>UserProfile.vue"] -- "chama uma action" --> B["🍍 Store Pinia<br/>todo.ts"]
    B -- "fetch: GET, POST, PATCH, DELETE" --> C["🗄️ json-server<br/>porta 3000"]
    C -- "lê e grava" --> D[("💾 db.json")]
    C -- "resposta OK" --> B
    B -- "atualiza o state" --> A
```

| Camada | Responsabilidade |
|---|---|
| **Componentes** (`.vue`) | Mostram os dados e repassam os cliques para a store |
| **Store** (`todo.ts`) | Guarda o estado (`todos`, `loading`, `error`), calcula estatísticas e fala com a API |
| **Router** (`router/index.ts`) | Liga cada endereço a uma página |
| **json-server** + `db.json` | API REST simulada e persistência dos dados |

---

## 📁 Estrutura de pastas

```
todo-list-vue/
├── db.json                     # "Banco de dados" usado pelo json-server
├── package.json                # Dependências e scripts
├── tests/
│   └── todo.test.ts            # Testes unitários da store
└── src/
    ├── main.ts                 # Inicializa o app, o Pinia e o Router
    ├── App.vue                 # Componente raiz (contém o <RouterView />)
    ├── assets/
    │   └── main.css            # Estilos globais
    ├── router/
    │   └── index.ts            # Rotas: /, /profile e redirecionamento
    ├── stores/
    │   └── todo.ts             # Store Pinia: state, getters e actions
    └── components/
        ├── TodoList.vue        # Página da lista de tarefas
        └── UserProfile.vue     # Página de perfil com estatísticas
```

---

## 🗄️ API REST (json-server)

O json-server cria uma API REST completa a partir da chave `"todos"` do `db.json`:

| Operação (CRUD) | Método | Endpoint | Corpo enviado |
|---|---|---|---|
| 📋 Listar | `GET` | `/todos` | — |
| 🔍 Buscar uma | `GET` | `/todos/:id` | — |
| ➕ Criar | `POST` | `/todos` | `{ "title": "...", "completed": false }` |
| ☑️ Atualizar | `PATCH` | `/todos/:id` | `{ "completed": true }` |
| 🗑️ Excluir | `DELETE` | `/todos/:id` | — |

Formato de uma tarefa:

```json
{ "id": "1", "title": "Estudar Vue.js", "completed": false }
```

> [!NOTE]
> O `id` de tarefas novas é **gerado pela API**. Um id inexistente retorna **404 Not Found**.

---

## 🧪 Testes

```bash
npm run test:unit
```

São **9 testes** da store, escritos no padrão **AAA** (Arrange, Act, Assert). A API é substituída por um **mock** do `fetch` (`vi.fn()` + `vi.stubGlobal`), então os testes **não precisam do json-server ligado** e podem simular falhas.

| # | Teste | O que garante |
|---|---|---|
| 1 | Estado inicial vazio | `todos` vazio, `loading` falso, `error` nulo |
| 2 | Getters | `totalCount` e `completedCount` corretos |
| 3 | `fetchTodos` | Carrega as tarefas da API |
| 4 | API responde com falha | A mensagem de erro é guardada |
| 5 | Servidor fora do ar | "Failed to fetch" é guardado e o loading termina |
| 6 | `addTodo` | Envia POST com o título sem espaços e adiciona a tarefa |
| 7 | Título vazio | A API **não** é chamada |
| 8 | `toggleTodoCompletion` | Envia PATCH e inverte o `completed` |
| 9 | `deleteTodo` | Envia DELETE e remove só a tarefa certa |

---

## 📋 Requisitos do enunciado × implementação

| # | Requisito | Como foi atendido | Status |
|---|---|---|---|
| 1 | Lista de tarefas com CRUD | Actions `fetchTodos`, `addTodo`, `toggleTodoCompletion` e `deleteTodo`, todas usadas na `TodoList` | ✅ |
| 2 | Navegação com Vue Router | Rotas `/` (lista) e `/profile` (perfil), com `RouterLink` e rota pega-tudo | ✅ |
| 3 | Gerenciamento de estado com Pinia | Store `todo.ts` com state centralizado, actions e tratamento de erros (`try/catch/finally`) | ✅ |
| 4 | Perfil com estatísticas | Dados do usuário, total, concluídas, pendentes e barra de progresso, lidos da store | ✅ |
| 5 | Testes unitários | 9 testes da store com mock das chamadas à API | ✅ |
| 6 | Banco local com json-server | `db.json` servido como API REST com endpoints de CRUD e persistência | ✅ |

---

## 💡 Decisões técnicas

<details>
<summary><b>Por que a tela só muda depois da resposta da API?</b></summary>

Se a lista mudasse antes, uma falha de rede deixaria a tela mostrando algo que não foi salvo, e a tarefa "voltaria" ao recarregar a página. Por isso todas as actions seguem a ordem: **pedido → confere `response.ok` → atualiza o state**.
</details>

<details>
<summary><b>Por que o checkbox usa <code>:checked</code> + <code>@change</code> e não <code>v-model</code>?</b></summary>

O `v-model` alteraria o dado direto na tela, sem passar pela store nem pela API. Separando, `:checked` apenas **mostra** o estado e `@change` apenas **avisa** a store, que é a única a alterar os dados.
</details>

<details>
<summary><b>Por que usar o objeto devolvido pela API no <code>addTodo</code>?</b></summary>

Porque é ele que traz o `id` gerado pelo servidor. Sem o id, a tarefa recém-criada não poderia ser concluída nem excluída.
</details>

<details>
<summary><b>Por que <code>PATCH</code> e não <code>PUT</code>?</b></summary>

O `PATCH` altera apenas os campos enviados (`completed`). O `PUT` substituiria o objeto inteiro e exigiria enviar também o `title`.
</details>

<details>
<summary><b>Por que a proteção <code>if (totalCount === 0) return 0</code> no perfil?</b></summary>

Sem tarefas, o cálculo do progresso seria `0 / 0`, que em JavaScript resulta em `NaN`. A tela mostraria "NaN%" e a barra apareceria cheia.
</details>

<details>
<summary><b>Por que o perfil usa <i>lazy loading</i> no router?</b></summary>

Com `() => import(...)`, o código da página de perfil só é baixado quando o usuário a acessa, deixando a primeira abertura do site mais rápida.
</details>

<details>
<summary><b>Por que existe uma rota <code>/:pathMatch(.*)*</code>?</b></summary>

É uma rota "pega-tudo": qualquer endereço inexistente redireciona para a lista. Ela fica por último porque o router confere as rotas de cima para baixo.
</details>

---

<p align="center">
  Feito com 💚 por <b>Vinicius da Costa Chaves</b> · FGV · 2026
</p>
