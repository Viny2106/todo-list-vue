import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTodoStore, type Todo } from '../src/stores/todo'

const API_URL = 'http://localhost:3000/todos'

const mockTodos: Todo[] = [
  { id: '1', title: 'Estudar Vue', completed: false },
  { id: '2', title: 'Fazer exercícios', completed: true },
]

// Cria uma resposta falsa, parecida com a que o fetch devolveria
function fakeResponse(data: unknown, ok = true) {
  return { ok, json: async () => data }
}

const fetchMock = vi.fn()

describe('Todo Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('começa com o estado inicial vazio', () => {
    const store = useTodoStore()

    expect(store.todos).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
  })

  it('calcula o total e as concluídas (getters)', () => {
    const store = useTodoStore()
    store.todos = mockTodos.map((todo) => ({ ...todo }))

    expect(store.totalCount).toBe(2)
    expect(store.completedCount).toBe(1)
  })

  it('carrega as tarefas da API (fetchTodos)', async () => {
    fetchMock.mockResolvedValue(fakeResponse(mockTodos))
    const store = useTodoStore()

    await store.fetchTodos()

    expect(fetchMock).toHaveBeenCalledWith(API_URL)
    expect(store.todos).toEqual(mockTodos)
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
  })

  it('guarda o erro quando a API responde com falha', async () => {
    fetchMock.mockResolvedValue(fakeResponse(null, false))
    const store = useTodoStore()

    await store.fetchTodos()

    expect(store.error).toBe('Erro ao carregar as tarefas')
    expect(store.todos).toEqual([])
    expect(store.loading).toBe(false)
  })

  it('guarda o erro quando o servidor está fora do ar', async () => {
    fetchMock.mockRejectedValue(new Error('Failed to fetch'))
    const store = useTodoStore()

    await store.fetchTodos()

    expect(store.error).toBe('Failed to fetch')
    expect(store.loading).toBe(false)
  })

  it('adiciona uma tarefa (addTodo)', async () => {
    const newTodo = { id: '3', title: 'Nova tarefa', completed: false }
    fetchMock.mockResolvedValue(fakeResponse(newTodo))
    const store = useTodoStore()

    await store.addTodo('  Nova tarefa  ')

    expect(fetchMock).toHaveBeenCalledWith(
      API_URL,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ title: 'Nova tarefa', completed: false }),
      }),
    )
    expect(store.todos).toEqual([newTodo])
  })

  it('não chama a API quando o título está vazio', async () => {
    const store = useTodoStore()

    await store.addTodo('    ')

    expect(fetchMock).not.toHaveBeenCalled()
    expect(store.todos).toEqual([])
  })

  it('alterna a conclusão de uma tarefa (toggleTodoCompletion)', async () => {
    fetchMock.mockResolvedValue(fakeResponse({}))
    const store = useTodoStore()
    store.todos = mockTodos.map((todo) => ({ ...todo }))

    await store.toggleTodoCompletion('1')

    expect(fetchMock).toHaveBeenCalledWith(
      `${API_URL}/1`,
      expect.objectContaining({
        method: 'PATCH',
        body: JSON.stringify({ completed: true }),
      }),
    )
    expect(store.todos[0]?.completed).toBe(true)
  })

  it('deleta uma tarefa (deleteTodo)', async () => {
    fetchMock.mockResolvedValue(fakeResponse({}))
    const store = useTodoStore()
    store.todos = mockTodos.map((todo) => ({ ...todo }))

    await store.deleteTodo('2')

    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/2`, { method: 'DELETE' })
    expect(store.todos).toHaveLength(1)
    expect(store.todos.find((todo) => todo.id === '2')).toBeUndefined()
  })
})