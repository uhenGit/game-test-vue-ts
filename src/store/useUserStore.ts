import { defineStore } from 'pinia'
import { ref } from 'vue'
import { UserAPI } from '../api/userApi'
import type { User } from '../types/user'
import type { AxiosResponse } from 'axios'

interface Payload {
  userName: string
  phone: string
}

export const useUserStore = defineStore('user', () => {
  const currentUser = ref<User | null>(null)
  const isAuthenticated = ref<boolean>(false)
  const isLoading = ref<boolean>(false)

  const handleLogin = async (payload: Payload) => {
    try {
      isLoading.value = true
      const response: AxiosResponse = await UserAPI.getUsersList()

      if (response.status === 200) {
        const usersList: User[] = response.data
        const user: User | null = usersList
          .find(({ username, phone }) =>
            username.toLowerCase() === payload.userName.toLowerCase() && phone === payload.phone) || null

        if (user) {
          currentUser.value = user
          isAuthenticated.value = true
          localStorage.setItem('userId', user.id.toString(10))

          return user.id
        }

        return null
      }
    } catch (err) {
      console.error('Get user error: ', err)
    } finally {
      isLoading.value = false
    }
  }

  const handleLogout = (): void => {
    currentUser.value = null
    isAuthenticated.value = false
    localStorage.removeItem('userId')
  }

  return {
    currentUser,
    isAuthenticated,
    handleLogin,
    handleLogout,
    isLoading,
  }
})