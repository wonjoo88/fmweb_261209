import axios, { type InternalAxiosRequestConfig } from 'axios'
import { URLS } from '@/constants/urls'
import type { LoginResponse } from '@/types/auth'
import { clearAuth, saveAuth } from './auth'

const baseURL = import.meta.env.VITE_APP_API_URL
export const api = axios.create({ baseURL })

// 요청: 모든 요청에 accessToken 실어 보내기
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 동시에 여러 요청이 401을 받아도 재발급은 한 번만
let refreshing: Promise<void> | null = null

const refreshTokens = async () => {
  const refreshToken = localStorage.getItem('refreshToken')
  if (!refreshToken) throw new Error('no refresh token')

  // api가 아니라 axios로 호출해서 인터셉터를 타지 않게
  const res = await axios.post<LoginResponse>(`${baseURL}/auth/token`, { refreshToken })
  saveAuth(res.data)
}

// 응답: 401이면 재발급 후 원래 요청 재시도
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status !== 401 || original._retry || original.url === '/auth/login') {
      return Promise.reject(error)
    }
    original._retry = true

    try {
      refreshing ??= refreshTokens().finally(() => {
        // ??=는 "비어 있을 때만 넣는다"는 뜻
        refreshing = null
      })
      await refreshing
      return api(original)
    } catch (refreshError) {
      clearAuth()
      window.location.href = URLS.LOGIN
      return Promise.reject(refreshError)
    }
  },
)
