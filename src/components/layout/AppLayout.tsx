import { Outlet } from 'react-router'
import AppHeader from '@/components/layout/AppHeader'

export default function AppLayout() {
  return (
    <div className="flex h-screen flex-col">
      <AppHeader />
      <main className="min-h-0 flex-1 overflow-auto bg-gray-50 p-5">
        <Outlet />
      </main>
    </div>
  )
}
