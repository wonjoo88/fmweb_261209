import { createBrowserRouter } from 'react-router'

import GuestOnly from '@/components/auth/GuestOnly'
import RequireAuth from '@/components/auth/RequireAuth'
import DashboardPage from '@/pages/DashboardPage'
import LoginPage from '@/pages/LoginPage'
import { URLS } from '@/constants/urls'

export const router = createBrowserRouter([
  {
    // 로그인한 사람만
    Component: RequireAuth,
    children: [{ path: URLS.HOME, Component: DashboardPage }],
  },
  {
    // 로그인 안 한 사람만
    Component: GuestOnly,
    children: [{ path: URLS.LOGIN, Component: LoginPage }],
  },
])
