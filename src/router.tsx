import { createBrowserRouter } from 'react-router'

import GuestOnly from '@/components/auth/GuestOnly'
import RequireAuth from '@/components/auth/RequireAuth'
import DashboardPage from '@/pages/DashboardPage'
import LoginPage from '@/pages/LoginPage'
import { URLS } from '@/constants/urls'
import AppLayout from '@/components/layout/AppLayout'
import DtinPage from '@/pages/dtin/DtinPage'
import { MENU_PAGES } from '@/constants/menu'
import PlaceholderPage from '@/components/PlaceholderPage'
import NotFoundPage from '@/components/NotFoundPage'
import DtrtPage from '@/pages/dtrt/DtrtPage'
import DtobPage from '@/pages/dtob/DtobPage'
import DtivrPage from '@/pages/stock/DtivrPage'
import DtivPage from '@/pages/stock/DtivPage'
import DtivhPage from '@/pages/stock/DtivhPage'
import DtivePage from '@/pages/stock/DtivePage'
import SkuPage from '@/pages/sku/SkuPage'

export const router = createBrowserRouter([
  {
    // 로그인한 사람만
    Component: RequireAuth,
    children: [
      {
        Component: AppLayout,
        children: [
          { path: URLS.HOME, Component: DashboardPage },
          { path: URLS.INBOUND, Component: DtinPage },
          { path: URLS.OUTBOUND, Component: DtobPage },
          { path: URLS.RETURNS, Component: DtrtPage },
          { path: URLS.STOCK_REALTIME, Component: DtivrPage },
          { path: URLS.STOCK_DAILY, Component: DtivPage },
          { path: URLS.STOCK_PERIOD, Component: DtivhPage },
          { path: URLS.STOCK_EXPIRY, Component: DtivePage },
          { path: URLS.SKU, Component: SkuPage },
          ...MENU_PAGES.map((menu) => ({ path: menu.path, Component: PlaceholderPage })),
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
  {
    // 로그인 안 한 사람만
    Component: GuestOnly,
    children: [{ path: URLS.LOGIN, Component: LoginPage }],
  },
])
