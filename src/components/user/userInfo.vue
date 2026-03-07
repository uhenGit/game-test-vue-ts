<script setup lang="ts">
import { useUserStore } from '../../store/useUserStore.ts'

const userStore = useUserStore()
</script>
<template>
  <div
    v-if="userStore.currentUser"
    class="flex w-100 info-list"
  >
    <div class="flex col info-list__item">
      <h4>
        Name
      </h4>
      <p>
        {{ userStore.currentUser.name }}
      </p>
    </div>
    <div class="flex col info-list__item">
      <h4>
        Email
      </h4>
      <p>
        {{ userStore.currentUser.email }}
      </p>
    </div>
    <div class="flex col info-list__item">
      <h4>
        User name
      </h4>
      <p>
        {{ userStore.currentUser.username }}
      </p>
    </div>
    <div class="flex col info-list__item">
      <h4>
        Phone
      </h4>
      <p>
        {{ userStore.currentUser.phone }}
      </p>
    </div>
    <div class="flex col info-list__item">
      <h4>
        Website
      </h4>
      <p>
        {{ userStore.currentUser.website }}
      </p>
    </div>
  </div>
</template>
<style scoped>
.info-list {
  justify-content: space-around;
  padding-inline: 2rem;
  margin-block: 1rem;
}

.info-list__item {
  border-radius: .5rem;
  border: 1px solid var(--white);
  color: var(--main-extra-light);
  padding: 1rem 2rem;
  gap: .75rem;

  h4 {
    font-size: 1.5rem;
    font-weight: 500;
  }

  p {
    font-size: 1rem;
    font-weight: 700;
  }
}
</style>