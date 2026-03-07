import api from './axiosInstance'
import { url } from './constants'

export const TodoApi = {
  getTodos() {
    return api.get(`${url}todos`)
  }
}