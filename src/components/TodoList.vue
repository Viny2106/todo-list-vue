<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
const newTodoTitle = ref('')

onMounted(() => {
  store.fetchTodos()
})

async function handleAddTodo() {
  await store.addTodo(newTodoTitle.value)
  if (!store.error) {
    newTodoTitle.value = ''
  }
}
</script>

<template>
  <div class="todo-container">
    <header class="todo-header">
      <h1>Minhas Tarefas</h1>
      <RouterLink to="/profile" class="profile-link">Perfil</RouterLink>
    </header>

    <form class="todo-form" @submit.prevent="handleAddTodo">
      <input
        v-model="newTodoTitle"
        type="text"
        placeholder="O que você precisa fazer?"
        :disabled="store.loading"
      />
      <button type="submit" :disabled="store.loading || !newTodoTitle.trim()">Adicionar</button>
    </form>

    <p v-if="store.error" class="message error">{{ store.error }}</p>

    <p v-if="store.loading && store.todos.length === 0" class="message">Carregando tarefas...</p>
    <p v-else-if="store.todos.length === 0 && !store.error" class="message">
      Nenhuma tarefa ainda. Adicione a primeira!
    </p>
    <ul v-else class="todo-list">
      <li
        v-for="todo in store.todos"
        :key="todo.id"
        class="todo-item"
        :class="{ completed: todo.completed }"
      >
        <label class="todo-label">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="store.toggleTodoCompletion(todo.id)"
          />
          <span>{{ todo.title }}</span>
        </label>
        <button class="delete-btn" @click="store.deleteTodo(todo.id)">Excluir</button>
      </li>
    </ul>

    <footer class="todo-footer">
      {{ store.completedCount }} de {{ store.totalCount }} concluídas
    </footer>
  </div>
</template>

<style scoped>
.todo-container {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  color: #2c3e50;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.todo-header h1 {
  font-size: 1.6rem;
  margin: 0;
}

.profile-link {
  padding: 8px 14px;
  background: #42b883;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}

.profile-link:hover {
  background: #369870;
}

.todo-form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.todo-form input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}

.todo-form input:focus {
  outline: none;
  border-color: #42b883;
}

.todo-form button {
  padding: 10px 16px;
  background: #42b883;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
}

.todo-form button:disabled {
  background: #a8d5c0;
  cursor: not-allowed;
}

.message {
  text-align: center;
  color: #888;
  padding: 12px;
}

.message.error {
  color: #c0392b;
  background: #fdecea;
  border-radius: 8px;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.todo-label {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  cursor: pointer;
}

.todo-label input {
  width: 18px;
  height: 18px;
  accent-color: #42b883;
}

.todo-item.completed span {
  text-decoration: line-through;
  color: #aaa;
}

.delete-btn {
  padding: 6px 12px;
  background: #fdecea;
  color: #c0392b;
  border: 1px solid #f5c6c0;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
}

.delete-btn:hover {
  background: #c0392b;
  color: #fff;
}

.todo-footer {
  margin-top: 16px;
  text-align: right;
  font-size: 0.9rem;
  color: #888;
}

@media (max-width: 480px) {
  .todo-container {
    margin: 0;
    border-radius: 0;
    padding: 16px;
  }

  .todo-form {
    flex-direction: column;
  }
}
</style>