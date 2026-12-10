import { URLS } from '@/constants/urls'
import { Navigate, Outlet } from 'react-router'

// 로그인 한 사람만
export default function RequireAuth() {
  const isLoggedIn = !!localStorage.getItem('accessToken')

  if (!isLoggedIn) return <Navigate to={URLS.LOGIN} replace />
  return <Outlet />
}
