import { URLS } from '@/constants/urls'
import { Navigate, Outlet } from 'react-router'

export default function GuestOnly() {
  const isLoggedIn = !!localStorage.getItem('accessToken')

  if (isLoggedIn) return <Navigate to={URLS.HOME} replace />
  return <Outlet />
}
