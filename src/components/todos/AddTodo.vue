<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useTemplateRef, ref } from 'vue'
import AccordionItem from '../../components/ui/AccordionItem.vue'
import BaseInput from '../../components/ui/BaseInput.vue'
import { useTodoStore } from '../../store/useTodoStore.ts'

const route = useRoute()
const todoStore = useTodoStore()
const title = ref<string>('')
const accordion = useTemplateRef<typeof AccordionItem>('accordion')

const onCreateTodo = () => {
  todoStore.addTodo({ userId: route.params.id as string, title: title.value })
  title.value = ''
  accordion.value?.toggleAccordion()
}
</script>
<template>
  <accordion-item ref="accordion">
    <template #head>
      <span>Add todo</span>
    </template>
    <template #body>
      <div class="flex col">
        <span class="label">Current user ID</span>
        <input
          type="text"
          disabled
          :value="route.params.id"
          class="add__id"
        />
      </div>
      <base-input
        v-model="title"
        placeholder="title"
        class="add__title"
      >
        <span class="label">Add todo</span>
      </base-input>
      <button
        class="btn btn__primary add__action"
        @click="onCreateTodo"
      >
        Create
      </button>
    </template>
  </accordion-item>
</template>
<style scoped>
.add__id {
  width: 12rem;
  height: 38px;
  border-radius: 5px;
  padding: 10px;
  align-items: center;
  justify-content: space-between;
  color: var(--text-color);
  background: var(--white);
  margin-top: .25rem;
}

:deep(.add__title),
.add__action {
  height: 38px;
}

.add__action {
  align-self: end;
}
</style>