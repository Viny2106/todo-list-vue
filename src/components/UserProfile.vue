<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()

const user = {
  name: 'Vinicius da Costa Chaves',
  email: 'viniciuscostauk@gmail.com',
  role: 'Estudante de ADS - FGV',
}

const pendingCount = computed(() => store.totalCount - store.completedCount)

const progress = computed(() => {
  if (store.totalCount === 0) return 0
  return Math.round((store.completedCount / store.totalCount) * 100)
})

onMounted(() => {
  if (store.todos.length === 0) {
    store.fetchTodos()
  }
})
</script>

<template>
  <div class="profile-container">
    <section class="profile-card">
      <div class="avatar">{{ user.name.charAt(0) }}</div>
      <h1>{{ user.name }}</h1>
      <p class="role">{{ user.role }}</p>
      <p class="email">{{ user.email }}</p>
    </section>

    <p v-if="store.error" class="message error">⚠️ {{ store.error }}</p>
    <p v-else-if="store.loading" class="message">Carregando estatísticas...</p>

    <section v-else class="stats">
      <div class="stat">
        <span class="stat-number">{{ store.totalCount }}</span>
        <span class="stat-label">Total</span>
      </div>
      <div class="stat">
        <span class="stat-number done">{{ store.completedCount }}</span>
        <span class="stat-label">Concluídas</span>
      </div>
      <div class="stat">
        <span class="stat-number pending">{{ pendingCount }}</span>
        <span class="stat-label">Pendentes</span>
      </div>
    </section>

    <section class="progress">
      <div class="progress-info">
        <span>Progresso</span>
        <span>{{ progress }}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
    </section>

    <RouterLink to="/" class="back-link">← Voltar para as tarefas</RouterLink>
  </div>
</template>

<style scoped>
.profile-container {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  color: #2c3e50;
}

.profile-card {
  text-align: center;
  margin-bottom: 24px;
}

.avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: #42b883;
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-card h1 {
  font-size: 1.4rem;
  margin: 0 0 4px;
}

.role {
  color: #42b883;
  font-weight: 600;
  margin: 0;
}

.email {
  color: #888;
  margin: 4px 0 0;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stat {
  background: #f7f9fa;
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 1.8rem;
  font-weight: 700;
}

.stat-number.done {
  color: #42b883;
}

.stat-number.pending {
  color: #e67e22;
}

.stat-label {
  font-size: 0.85rem;
  color: #888;
}

.progress {
  margin-bottom: 24px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  margin-bottom: 6px;
}

.progress-bar {
  height: 10px;
  background: #eee;
  border-radius: 5px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #42b883;
  transition: width 0.4s ease;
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

.back-link {
  display: block;
  text-align: center;
  padding: 10px;
  background: #42b883;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}

.back-link:hover {
  background: #369870;
}

@media (max-width: 480px) {
  .profile-container {
    margin: 0;
    border-radius: 0;
    padding: 16px;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>