<script setup lang="ts">
import { onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()

onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <main style="padding: 20px">
    <h1>🧪 Teste da Store</h1>

    <p>Carregando: {{ store.loading }}</p>
    <p>Erro: {{ store.error }}</p>
    <p>Total: {{ store.totalCount }} | Concluídas: {{ store.completedCount }}</p>

    <button @click="store.addTodo('Tarefa de teste')">➕ Adicionar</button>

    <ul>
      <li v-for="todo in store.todos" :key="todo.id">
        {{ todo.id }} - {{ todo.title }} - {{ todo.completed ? '✅' : '⬜' }}
        <button @click="store.toggleTodoCompletion(todo.id)">Alternar</button>
        <button @click="store.deleteTodo(todo.id)">Deletar</button>
      </li>
    </ul>
  </main>
</template>