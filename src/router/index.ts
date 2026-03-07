import { createRouter, createWebHistory } from 'vue-router'
import { routes } from '@/router/routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, _from, next) => {
  const isAuthenticated = !!localStorage.getItem('userId')
  document.title = to.meta.title || 'Game test'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'register' })
  } else {
    return next()
  }
})

export default router