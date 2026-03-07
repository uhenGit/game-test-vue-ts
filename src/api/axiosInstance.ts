import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    // @todo handle auth
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      // @todo redirects and unauthorized error handling
    }

    if (status === 403) {
      console.error('Forbidden: You do not have access to this resource.')
    }

    if (status >= 500) {
      console.error('Server error. Please try again later.')
    }

    return Promise.reject(error)
  }
)

export default api