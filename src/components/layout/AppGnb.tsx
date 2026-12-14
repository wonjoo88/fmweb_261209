import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MENU, type MenuItem } from '@/constants/menu'

// 드롭다운 안의 항목 하나. 누르면 해당 주소로 이동한다
function MenuLink({ item, inset }: { item: MenuItem; inset?: boolean }) {
  return (
    <DropdownMenuItem asChild inset={inset}>
      <Link to={item.path ?? '#'}>{item.label}</Link>
    </DropdownMenuItem>
  )
}

export default function AppGnb() {
  return (
    <nav className="flex gap-0.5">
      {MENU.map((menu) =>
        menu.children ? (
          // 하위 메뉴가 있으면: 누르면 열리는 드롭다운
          <DropdownMenu key={menu.label}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost">{menu.label}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              {menu.children.map((child) =>
                child.children ? (
                  // 3단계가 있으면: 그룹 제목 + 들여쓴 항목들
                  <DropdownMenuGroup key={child.label}>
                    <DropdownMenuLabel>{child.label}</DropdownMenuLabel>
                    {child.children.map((leaf) => (
                      <MenuLink key={leaf.label} item={leaf} inset />
                    ))}
                  </DropdownMenuGroup>
                ) : (
                  <MenuLink key={child.label} item={child} />
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          // 하위 메뉴가 없으면: 바로 이동하는 링크
          <Button key={menu.label} variant="ghost" asChild>
            <Link to={menu.path ?? '#'}>{menu.label}</Link>
          </Button>
        ),
      )}
    </nav>
  )
}
