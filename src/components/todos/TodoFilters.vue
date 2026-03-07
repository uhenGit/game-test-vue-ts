<script setup lang="ts">
import { ref } from 'vue'
import AccordionItem from '../../components/ui/AccordionItem.vue'
import BaseSelect from '../../components/ui/BaseSelect.vue'
import BaseInput from '../../components/ui/BaseInput.vue'
import IconFilter from '../../components/icons/IconFilter.vue'

const props = defineProps<{
  statusOptions: { label: string; value: number }[]
  userIdOptions: { label: string | number; value: number }[]
}>()

const emit = defineEmits<{
  'update:status': [value: number]
  'update:userId': [value: number]
  'update:search': [value: string]
}>()

const isOpen = ref<boolean>(false)
const selectedStatus = ref<number>(-1)
const selectedUserId = ref<number>(-1)
const searchInput = ref<string>('')

const toggleFilters = (): void => {
  isOpen.value = !isOpen.value
}

const handleStatusChange = (value: number): void => {
  selectedStatus.value = value
  emit('update:status', value)
}

const handleUserChange = (value: number): void => {
  selectedUserId.value = value
  emit('update:userId', value)
}
</script>
<template>
  <accordion-item>
    <template #head>
      <icon-filter />
      <span>Filters</span>
    </template>
    <template #body>
      <base-input
        v-model="searchInput"
        placeholder="title"
        class="search-input"
        @update:model-value="$emit('update:search', $event)"
      >
        <span class="label">Search by</span>
      </base-input>
      <base-select
        :model-value="selectedStatus"
        :options="props.statusOptions"
        placeholder="Filter by status"
        @update:model-value="handleStatusChange"
      >
        <span class="label">Filter by todo status</span>
      </base-select>
      <base-select
        :model-value="selectedUserId"
        :options="props.userIdOptions"
        placeholder="Filter by user id"
        @update:model-value="handleUserChange"
      >
        <span class="label">Filter by user id</span>
      </base-select>
    </template>
  </accordion-item>
</template>
<style scoped>
:deep(.search-input) {
  height: 38px;
}
</style>