import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

// 한 페이지에 보여 줄 줄 수 선택지
const PAGE_SIZE_OPTIONS = [100, 200, 300, 500]

interface TablePaginationProps {
  pageNo: number // 0이 첫 페이지
  pageSize: number
  total: number // 조건에 맞는 전체 건수
  onPageChange: (pageNo: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export default function TablePagination({
  pageNo,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) {
  const lastPageNo = Math.max(0, Math.ceil(total / pageSize) - 1)
  const start = total === 0 ? 0 : pageNo * pageSize + 1
  const end = Math.min((pageNo + 1) * pageSize, total)

  return (
    <div className="mt-3 flex items-center justify-end gap-4 text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span>Rows per page</span>
        <Select value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
          <SelectTrigger size="sm" className="w-20" aria-label="페이지 크기">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_SIZE_OPTIONS.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <span className="tabular-nums">
        {start.toLocaleString()}-{end.toLocaleString()} of {total.toLocaleString()}
      </span>
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={pageNo <= 0}
          aria-label="이전 페이지"
          onClick={() => onPageChange(pageNo - 1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={pageNo >= lastPageNo}
          aria-label="다음 페이지"
          onClick={() => onPageChange(pageNo + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  )
}
