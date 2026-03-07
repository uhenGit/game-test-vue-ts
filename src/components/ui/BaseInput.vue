<script setup lang="ts">
defineProps({
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  modelValue: {
    type: String,
    default: ''
  },
})

const emit = defineEmits(['update:model-value'])

const handleInput = (evt: Event): void => {
  const value = (evt.target as HTMLInputElement).value
  emit('update:model-value', value)
}
</script>

<template>
  <label class="flex col form-field">
    <slot />
    <input
      :type="type"
      class="form-field__input"
      :class="{ 'form-field__input--fail': error }"
      :placeholder="placeholder"
      :value="modelValue"
      v-bind="$attrs"
      @input="handleInput"
    >
    <span v-if="error" class="form-field__error">
      {{ error }}
    </span>
  </label>
</template>
<style scoped>
.form-field {
  position: relative;
  user-select: none;
  gap: .25rem;
}

.form-field__input {
  border: 2px solid transparent;
  overflow: hidden;
  border-radius: 5px;
  padding: 10px;
  width: 100%;
  font-weight: 400;
  font-size: 17px;
  line-height: 21px;
  color: var(--text-input);
  background: var(--white);
}

&.form-field__input::placeholder {
  color: rgb(157 162 173);
}

.form-field__input--fail {
  border: 2px solid #D84626;
}

.form-field__error {
  font-weight: 700;
  text-transform: uppercase;
  font-size: 12px;
  line-height: 132%;
  background: #ff472e6e;
  color: #ffffffc4;
  padding: .25rem;
  border-radius: 0.5rem;
  max-width: max-content;
}
</style>
