<script setup lang="ts">
import TodoList from '../../components/todos/TodoList.vue'
import { useTodoStore } from '../../store/useTodoStore.ts'

const todoStore = useTodoStore()
</script>
<template>
  <section class="flex col center">
    <h2>User's favorites</h2>
    <div
      v-if="todoStore.favorites.length"
      class="flex col todo-wrapper"
    >
      <todo-list :todos="todoStore.favorites"/>
    </div>
    <div v-else>
      No favorites found
    </div>
  </section>
</template>
<style scoped>
.todo-wrapper {
  gap: 1rem;
  width: 70%;
  margin-block: 1rem;
}
section.center {
  width: 70%;
}
</style>