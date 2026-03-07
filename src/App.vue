<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from './store/useUserStore'

const userStore = useUserStore()
const router = useRouter()

const onLogout = ():void => {
  userStore.handleLogout()
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}

const isRouteMatches = (routeName: string): boolean => {
  return router.currentRoute.value.name === routeName
}
</script>
<template>
  <header class="flex">
    <nav
      v-if="router.currentRoute.value.meta.requiresAuth"
      class="flex"
    >
      <router-link
        :class="{ 'active': isRouteMatches('favorites') }"
        :to="{ name: 'favorites' }"
      >
        Favorites
      </router-link>
      <a
        v-show="!isRouteMatches('user')"
        :class="{ 'active': isRouteMatches('user') }"
        @click.prevent="goBack"
      >
        Back
      </a>
    </nav>
    <button
      v-if="router.currentRoute.value.meta.requiresAuth"
      class="btn btn__secondary logout"
      @click="onLogout"
    >
      logout
    </button>
  </header>
  <main class="flex col center">
    <router-view />
  </main>
  <footer>

  </footer>
</template>
<style scoped>
header.flex {
  justify-content: space-between;
}

nav.flex {
  gap: 2rem;
}
</style>
