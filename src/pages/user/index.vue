<script setup lang="ts">
import { onBeforeMount, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import UserInfo from '../../components/user/userInfo.vue'
import AddTodo from '../../components/todos/AddTodo.vue'
import TodoFilters from '../../components/todos/TodoFilters.vue'
import TodoList from '../../components/todos/TodoList.vue'
import { useTodoStore } from '../../store/useTodoStore.ts'
import { useUserStore } from '../../store/useUserStore.ts'
import type { Todo } from '../../types/todo'

interface TodoStatus {
  completed?: boolean
  isFav: boolean
}

interface SelectOption {
  label: string | number
  value: number
}

const todoStatusMap: Record<number, TodoStatus> = {
  0: { completed: false, isFav: false },
  1: { completed: true,  isFav: false },
  2: { isFav: true },
}

interface Filters {
  selectedTodoStatus: number
  selectedUserId: number
  searchInput: string
}

const todoStore = useTodoStore()
const userStore = useUserStore()
const router = useRouter()
const filters: Filters = reactive({
  selectedTodoStatus: -1,
  selectedUserId: -1,
  searchInput: ''
})
const filteredTodos = computed(() => {
  // in case if the filter params will increase
  const isEmptyStatusFilter = [null, -1, '', '-1'].includes(filters.selectedTodoStatus)
  const isEmptyUserIdFilter = [null, -1, '', '-1'].includes(filters.selectedUserId)
  let filtered = todoStore.todoList

  if (filters.selectedTodoStatus === -1 && filters.selectedUserId === -1 && !filters.searchInput) {
    return filtered
  }

  if (!isEmptyStatusFilter && filters.selectedTodoStatus !== 2) {
    filtered = todoStore.todoList
      .filter((todo: Todo) => todo.completed === todoStatusMap[filters.selectedTodoStatus]?.completed)
  }

  if (!isEmptyUserIdFilter) {
    filtered = todoStore.todoList.filter((todo: Todo) => todo.userId === filters.selectedUserId)
  }

  if (filters.selectedTodoStatus === 2) {
    filtered = todoStore.todoList.filter((todo: Todo) => todo.isFav === todoStatusMap[filters.selectedTodoStatus]?.isFav)
  }

  const trimmedLowerSearchInput = filters.searchInput.trim().toLowerCase()
  if (trimmedLowerSearchInput) {
    filtered = filtered.filter(({ title }) => title.toLowerCase().includes(trimmedLowerSearchInput))
  }

  return filtered
})

const statusOptions = [
  { label: 'All', value: -1 },
  { label: 'Pending', value: 0 },
  { label: 'Completed', value: 1 },
  { label: 'Favorite', value: 2 },
]

const userIdOptions = computed(() => ([] as SelectOption[]).concat(
  { label: 'All', value: -1 },
  Array
    .from(new Set(
      todoStore.todoList
        .map(({ userId }) => userId)))
    .map((id) => ({ label: id, value: id }))
))

const handleStatusChange = (value: number): void => {
  // the status key is main and should drop the userId key to default
  filters.selectedUserId = -1
  filters.selectedTodoStatus = value
}

const handleUserIdChange = (value: number): void => {
  filters.selectedUserId = value
}

const handleSearch = (value: string): void => {
  filters.searchInput = value
}

onBeforeMount(async () => {
  if (userStore.currentUser) {
    await todoStore.loadTodos()
  } else {
    userStore.handleLogout()
    await router.push('/')
  }
})
</script>
<template>
  <section class="flex col center">
    <h2>User info</h2>
    <user-info />
    <div
      v-if="!todoStore.isLoading"
      class="flex col todo-wrapper"
    >
      <add-todo />
      <todo-filters
        :status-options="statusOptions"
        :user-id-options="userIdOptions"
        @update:status="handleStatusChange"
        @update:userId="handleUserIdChange"
        @update:search="handleSearch"
      />
      <todo-list :todos="filteredTodos"/>
    </div>
    <div v-else>
      Loading...
    </div>
  </section>
</template>
<style scoped>
.todo-wrapper {
  gap: 1rem;
  width: 70%;
}
section.center {
  width: 70%;
}
</style>