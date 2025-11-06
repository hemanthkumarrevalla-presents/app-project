import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

export const ACCESS_TOKEN_KEY = 'aerodesk.accessToken'
export const REFRESH_TOKEN_KEY = 'aerodesk.refreshToken'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
})

apiClient.interceptors.request.use((config) => {
  const token = window.localStorage.getItem(ACCESS_TOKEN_KEY)
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = window.localStorage.getItem(REFRESH_TOKEN_KEY)
      if (!refreshToken) {
        return Promise.reject(error)
      }
      try {
        const refreshResponse = await axios.post(
          `${API_BASE_URL}/api/auth/refresh`,
          { refresh_token: refreshToken },
          { headers: { 'Content-Type': 'application/json' } },
        )
        const { access_token: accessToken, refresh_token: newRefreshToken } = refreshResponse.data
        window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
        if (newRefreshToken) {
          window.localStorage.setItem(REFRESH_TOKEN_KEY, newRefreshToken)
        }
        const retryConfig = error.config
        retryConfig.headers.Authorization = `Bearer ${accessToken}`
        return apiClient.request(retryConfig)
      } catch (refreshError) {
        window.localStorage.removeItem(ACCESS_TOKEN_KEY)
        window.localStorage.removeItem(REFRESH_TOKEN_KEY)
        return Promise.reject(refreshError)
      }
    }
    return Promise.reject(error)
  },
)

export const setAuthTokens = (accessToken: string, refreshToken: string) => {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
  window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
}

export const clearAuthTokens = () => {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY)
  window.localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export default apiClient
