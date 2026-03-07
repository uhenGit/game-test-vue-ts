import { defineStore } from 'pinia'
import { ref } from 'vue'
import { TodoApi } from '../api/todoApi'
import type { Todo } from '../types/todo'
import type { AxiosResponse } from 'axios'

interface Payload {
  title: string
  userId: string
}

export const useTodoStore = defineStore('favorites', () => {
  const savedFavs = localStorage.getItem('favorites')
  const parsedFavs: Todo[] = savedFavs ? JSON.parse(savedFavs) : []

  const todoList = ref<Todo[]>([])
  const favorites = ref<Todo[]>(parsedFavs)
  const isLoading = ref<boolean>(false)

  const loadTodos = async () => {
    try {
      isLoading.value = true
      const response: AxiosResponse = await TodoApi.getTodos()

      if (response.status === 200) {
        todoList.value = updateWithFavs(response.data)
      }
    } catch (err) {
      console.error('Load todo error: ', err)
    } finally {
      isLoading.value = false
    }
  }

  const addFavorite = (todo: Todo): void => {
    if (!favorites.value.find(f => f.id === todo.id)) {
      favorites.value.push(todo)
    }

    localStorage.setItem('favorites', JSON.stringify(favorites.value))
    todoList.value = updateWithFavs(todoList.value)
  }

  const removeFavorite = (id: number): void => {
    favorites.value = favorites.value.filter(f => f.id !== id)
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
    todoList.value = updateWithFavs(todoList.value)
  }

  const updateWithFavs = (initialList: Todo[]) => {
    return initialList.map((todo: Todo) => {
      return {
        ...todo,
        isFav: !!favorites.value.find(({ id }) => id === todo.id)
      }
    })
  }

  const addTodo = (payload: Payload): void => {
    const today = Date.now()
    const newTodo: Todo = {
      ...payload,
      userId: parseInt(payload.userId),
      isFav: false,
      completed: false,
      createdAt: today.toString(),
      id: today,
    }

    todoList.value.push(newTodo)
  }

  const isFavorite = (id: number): boolean => favorites.value.some(f => f.id === id)

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    loadTodos,
    todoList,
    isLoading,
    addTodo,
  }
})