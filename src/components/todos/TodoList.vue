<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useTodoStore } from '../../store/useTodoStore.ts'
import type { Todo } from '../../types/todo'

defineProps<{ todos: Todo[] }>()
const todoStore = useTodoStore()
const router = useRouter()

const isUserPage = () => router.currentRoute.value.name === 'user'
const onToggleFavs = (todo: Todo): void => {
  if (todo.isFav) {
    todoStore.removeFavorite(todo.id)
  } else {
    todoStore.addFavorite(todo)
  }

}
</script>
<template>
  <div class="flex col w-100 todo-table">
    <div class="flex todo-table__head">
      <p class="todo-table__head-cell todo-table__head-cell--id">#</p>
      <p class="todo-table__head-cell">Task</p>
      <p class="todo-table__head-cell todo-table__head-cell--status">Status</p>
      <p
        v-if="isUserPage()"
        class="todo-table__head-cell todo-table__head-cell--id"
      >
        Favorite
      </p>
    </div>
    <ul class="flex col todo-table__body">
      <li
        v-for="todo in todos"
        :key="todo.id"
        class="flex todo-table__row"
        :class="{ 'todo-table__row--completed': todo.completed }"
      >
        <span class="todo-table__cell todo-table__cell--id">{{ todo.id }}</span>
        <span class="todo-table__cell todo-table__cell--title">{{ todo.title }}</span>
        <span class="flex todo-table__cell todo-table__cell--status">
          <span class="todo-table__badge" :class="todo.completed ? 'todo-table__badge--done' : 'todo-table__badge--pending'">
            {{ todo.completed ? 'Done' : 'Pending' }}
          </span>
        </span>
        <span
          v-if="isUserPage()"
          class="todo-table__cell todo-table__cell--id todo-fav-toggler"
          @click="onToggleFavs(todo)"
        >
          {{ todo.isFav ? 'fav' : 'unfav' }}
        </span>
      </li>
      <li v-if="!todos?.length" class="todo-table__empty">
        No todos found
      </li>
    </ul>

  </div>
</template>
<style scoped>
.todo-table {
  border-radius: 5px;
  max-height: 500px;
  border: 1px solid var(--main-extra-light);
}

.todo-table__head {
  align-items: center;
  padding: 0.75rem 1rem;
  background: var(--main-dark);
  gap: 1rem;
  border-radius: 5px;
}

.todo-table__head-cell {
  flex: 1;
  margin: 0;
  font-weight: 700;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--main-extra-light);
}

.todo-table__head-cell--id {
  flex: 0 0 2rem;
  text-align: center;
}

.todo-table__head-cell--status {
  flex: 0 0 6rem;
  text-align: center;
}

.todo-table__body {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  background: #191b22;
}

.todo-table__row {
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--main-extra-light);
  transition: background 0.15s ease;
}

.todo-table__row:last-child {
  border-bottom: none;
}

.todo-table__row:hover {
  background: color-mix(in srgb, var(--main-extra-light) 20%, transparent);
}

.todo-table__row--completed .todo-table__cell--title {
  text-decoration: line-through;
  color: var(--main-dark);
}

.todo-table__cell {
  flex: 1;
  font-size: 14px;
  color: var(--main-light);
}

.todo-table__cell--id {
  flex: 0 0 2rem;
  text-align: center;
  font-weight: 700;
  color: var(--main-light);
}

.todo-table__cell--status {
  flex: 0 0 6rem;
  justify-content: center;
}

.todo-table__badge {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.6rem;
  border-radius: .5rem;
}

.todo-table__badge--done {
  background: color-mix(in srgb, var(--primary) 20%, transparent);
  color: var(--primary);
}

.todo-table__badge--pending {
  background: color-mix(in srgb, var(--main-light) 20%, transparent);
  color: var(--main-light);
}

.todo-table__empty {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--main-light);
  font-size: 14px;
  list-style: none;
}

.todo-fav-toggler {
  cursor: pointer;
}
</style>