import api from './axiosInstance.ts'
import { url } from './constants'

export const UserAPI = {
  getUsersList() {
    return api.get(`${url}users`)
  }
}