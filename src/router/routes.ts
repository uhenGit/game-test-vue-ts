import index from '../pages/index.vue'
import auth from '../layoutes/auth.vue'
import defaultLayout from '../layoutes/default.vue'
import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: auth,
    children: [
      {
        path: '/',
        name: 'register',
        component: index,
        meta: {
          requiresAuth: false,
          isAuthRoute: true,
          title: 'Register',
        },
      },
    ]
  },
  {
    path: '/user',
    component: defaultLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '/:id',
        name: 'user',
        component: () => import('../pages/user/index.vue'),
        meta: {
          requiresAuth: true,
          title: 'User'
        },
      },
      {
        path: '/favorites',
        name: 'favorites',
        component: () => import('../pages/favorites/index.vue'),
        meta: {
          requiresAuth: true,
          title: 'Favorites',
        },
      },
    ]
  }
]