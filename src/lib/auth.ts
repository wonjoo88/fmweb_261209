import type { LoginResponse } from "@/types/auth"


export const clearAuth = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
}

export const saveAuth = (data: LoginResponse) => {
  const { accessToken, refreshToken, ...user } = data
  localStorage.setItem('accessToken', accessToken)
  localStorage.setItem('refreshToken', refreshToken)
  localStorage.setItem('user', JSON.stringify(user))
}