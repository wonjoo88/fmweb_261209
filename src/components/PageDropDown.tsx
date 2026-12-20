import {
  ArrowDownToLine,
  BetweenHorizontalStart,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileSpreadsheet,
} from 'lucide-react'
import ButtonBoxIcon from './ButtonBoxIcon'
import { Button } from './ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from './ui/dropdown-menu'
import { useState } from 'react'

interface PageDropDownProps {
  onSheet?: () => void
  onExcelDown?: () => void
}

export default function PageDropDown({ onSheet, onExcelDown }: PageDropDownProps) {
  const [open, setOpen] = useState(false)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <BetweenHorizontalStart className="size-4 text-green-800" />
          시트ㆍ엑셀관리 {open ? <ChevronUp /> : <ChevronDown />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-50" align="end">
        <DropdownMenuGroup>
          {onSheet && (
            <ButtonBoxIcon
              boxIcon={<FileSpreadsheet />}
              title="구글시트로열기"
              smIcon={<ExternalLink />}
              description="실시간 스프레드시트 연동"
              onSelect={onSheet}
            />
          )}
          {onSheet && onExcelDown && <DropdownMenuSeparator />}
          {onExcelDown && (
            <ButtonBoxIcon
              boxIcon={<ArrowDownToLine />}
              title="엑셀다운로드"
              color="gray"
              description="조회목록 전체 내보내기"
              onSelect={onExcelDown}
            />
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
