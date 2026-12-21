import { Input } from '@/components/ui/input'
import { Button } from './ui/button'
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import { useState } from 'react'

interface SearchPanelProps {
  children?: React.ReactNode
  keywordPlaceholder?: string
  keyword?: string
  onKeywordChange?: (v: string) => void
  detailSearch?: React.ReactNode
  detailSearchTitle?: string

  onReset?: () => void
  onSearch?: () => void
}

export default function SearchPanel({
  children,
  keywordPlaceholder,
  keyword,
  onKeywordChange,
  detailSearch,
  detailSearchTitle,
  onReset,
  onSearch,
}: SearchPanelProps) {
  const [detailOpen, setDetailOpen] = useState<boolean>(false)
  return (
    <form
      className="mt-5 rounded-md border border-gray-100 bg-white p-5"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.()
      }}
    >
      <div className="mb-4 grid grid-cols-4 gap-4">{children}</div>
      <div className="flex items-center justify-center gap-3">
        {keywordPlaceholder && (
          <Input
            value={keyword}
            placeholder={keywordPlaceholder}
            onChange={(e) => onKeywordChange?.(e.target.value)}
          />
        )}
        <div className="flex gap-1">
          <Button type="button" onClick={onReset} aria-label="초기화">
            <RotateCcw />
          </Button>
          <Button type="submit">조회</Button>
        </div>
      </div>
      {detailSearch && (
        <div className="mt-5 border-t">
          <button
            type="button"
            className="mt-5 flex w-full cursor-pointer items-center justify-between"
            aria-expanded={detailOpen}
            onClick={() => setDetailOpen((prev) => !prev)}
          >
            <span className="font-bold">{detailSearchTitle}</span>
            <span className="flex items-center text-sm text-muted-foreground">
              {detailOpen ? '상세조건 접기' : '상세조건 펼치기'}
              {detailOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </button>
          {detailOpen && <div className="mt-4 grid grid-cols-4 gap-4">{detailSearch}</div>}
        </div>
      )}
    </form>
  )
}
