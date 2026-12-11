import { Outlet } from 'react-router'
import AppHeader from '@/components/layout/AppHeader'

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1 bg-gray-50 p-5">
        <Outlet />
      </main>
    </div>
  )
}
