import { URLS } from '@/constants/urls'
import { Navigate, Outlet } from 'react-router'

export default function GuestOnly() {
  const isLoggedIn = false // 8단계에서 토큰 확인으로 바꿈

  if (isLoggedIn) return <Navigate to={URLS.HOME} replace />
  return <Outlet />
}
