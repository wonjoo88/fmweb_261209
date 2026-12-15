import { Link, useLocation } from 'react-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb'
import { URLS } from '@/constants/urls'
import { MENU_PAGES } from '@/constants/menu'
import PageDropDown from '../PageDropDown'

export interface PageHeaderProps {
  badgeList?: React.ReactNode
}

export default function PageHeader({ badgeList }: PageHeaderProps) {
  const { pathname } = useLocation()
  const pageTitle = MENU_PAGES.find((p) => p.path === pathname)?.label

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to={URLS.HOME}>Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pageTitle}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-2 flex justify-between">
        <div className="flex items-center gap-2">
          <h2>{pageTitle}</h2>
          {badgeList}
        </div>
        <div>
          <PageDropDown sheet excelDown />
        </div>
      </div>
    </div>
  )
}
