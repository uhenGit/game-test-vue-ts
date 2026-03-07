<script setup lang="ts">
defineProps<{
  modelValue: number
  options: { label: string | number; value: string | number }[]
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:model-value': [value: number]
}>()

const onChange = (evt: Event): void => {
  const val = evt.target as HTMLSelectElement
  emit('update:model-value', parseInt(val.value))
}
</script>
<template>
  <label class="flex col form-field">
    <slot></slot>
    <select
      class="form-field__select"
      :value="modelValue"
      @change="onChange"
    >
      <option
        value=""
        disabled
        selected
        hidden
      >
        {{ placeholder ?? 'Select an option' }}
      </option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </label>
</template>
<style scoped>
.form-field {
  flex: 1;
  user-select: none;
  gap: .25rem;
}

.form-field__select {
  appearance: none;
  border: 2px solid var(--main-extra-light);
  border-radius: 5px;
  padding: 10px;
  width: 100%;
  font-size: 15px;
  font-weight: 400;
  color: var(--main-dark);
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.form-field:focus {
  outline: none;
  border-color: var(--primary);
}
</style>