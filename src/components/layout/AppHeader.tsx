import UserMenu from '@/components/layout/UserMenu'
import AppGnb from '@/components/layout/AppGnb'
import { URLS } from '@/constants/urls'
import { Link } from 'react-router'

export default function AppHeader() {

  const user = JSON.parse(localStorage.getItem('user') ?? 'null')

  return (
    <header className="flex w-full items-center justify-between border-b bg-white px-3 py-4">
      <div className="flex justify-between items-center gap-5">
        <Link to={URLS.HOME}>LOGO</Link>
        <AppGnb/>
      </div>
      <UserMenu userName={user?.name} />
    </header>
  )
}
