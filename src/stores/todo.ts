import { defineStore } from 'pinia'

export interface Todo {
  id: string
  title: string
  completed: boolean
}

const API_URL = 'http://localhost:3000/todos'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [] as Todo[],
    loading: false,
    error: null as string | null,
  }),

  getters: {
    totalCount: (state) => state.todos.length,
    completedCount: (state) => state.todos.filter((todo) => todo.completed).length,
  },

  actions: {
    async fetchTodos() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Erro ao carregar as tarefas')
        this.todos = await response.json()
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Erro desconhecido'
      } finally {
        this.loading = false
      }
    },

    async addTodo(title: string) {
      const trimmedTitle = title.trim()
      if (!trimmedTitle) return

      this.loading = true
      this.error = null
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: trimmedTitle, completed: false }),
        })
        if (!response.ok) throw new Error('Erro ao adicionar a tarefa')
        const newTodo: Todo = await response.json()
        this.todos.push(newTodo)
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Erro desconhecido'
      } finally {
        this.loading = false
      }
    },

    async toggleTodoCompletion(id: string) {
      const todo = this.todos.find((todo) => todo.id === id)
      if (!todo) return

      this.loading = true
      this.error = null
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: !todo.completed }),
        })
        if (!response.ok) throw new Error('Erro ao atualizar a tarefa')
        todo.completed = !todo.completed
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Erro desconhecido'
      } finally {
        this.loading = false
      }
    },

    async deleteTodo(id: string) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error('Erro ao deletar a tarefa')
        this.todos = this.todos.filter((todo) => todo.id !== id)
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Erro desconhecido'
      } finally {
        this.loading = false
      }
    },
  },
})