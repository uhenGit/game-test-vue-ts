<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref<boolean>(false)

const toggleAccordion = ():void => {
  isOpen.value = !isOpen.value
}

defineExpose({ toggleAccordion })
</script>
<template>
  <div class="flex col accordion">
    <button
      class="flex center accordion__trigger"
      :class="{ 'accordion__trigger--active': isOpen }"
      @click="toggleAccordion"
    >
      <slot name="head" />
    </button>
    <transition name="accordion">
      <div
        v-if="isOpen"
        class="flex accordion__body"
      >
        <slot name="body" />
      </div>
    </transition>
  </div>
</template>
<style scoped>
.accordion {
  gap: 0;
  width: 100%;
  padding: .5rem;
  border: 1px solid var(--main-extra-light);
  border-radius: 5px;
}

.accordion__trigger {
  gap: 0.5rem;
  align-self: flex-end;
  background: none;
  border: 2px solid var(--main-extra-light);
  border-radius: 5px;
  padding: 0.4rem 0.85rem;
  font-size: 14px;
  font-weight: 600;
  color: var(--main-dark);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
  position: relative;
}

.accordion__trigger:hover,
.accordion__trigger--active {
  border-color: var(--white);
}

.accordion__body {
  gap: 1rem;
  align-items: stretch;
  padding: 0.75rem 0;
  overflow: hidden;
}

.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.35s ease, opacity 0.3s ease, padding 0.35s ease;
  max-height: 200px;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}
</style>