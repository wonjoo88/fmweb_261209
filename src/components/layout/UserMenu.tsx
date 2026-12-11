import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { clearAuth } from '@/lib/auth'
import { URLS } from '@/constants/urls'
import { useNavigate } from 'react-router'

interface UserMenuProps {
  userName?: string
}




export default function UserMenu({ userName }: UserMenuProps) {



    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const handleLogout = async () => {
    try {
        await api.post('/auth/logout', { refreshToken: localStorage.getItem('refreshToken') })
    } finally {
        clearAuth()
        queryClient.clear()
        navigate(URLS.LOGIN, { replace: true })
    }
    }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarFallback>{userName?.[0]}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40" align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem>마이페이지</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={handleLogout} >
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
