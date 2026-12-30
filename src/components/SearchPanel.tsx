import { Input } from '@/components/ui/input'
import { Button } from './ui/button'
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import { useId, useState } from 'react'
import { Field, FieldLabel } from './ui/field'

interface SearchPanelProps {
  children?: React.ReactNode
  keywordPlaceholder?: string
  keyword?: string
  onKeywordChange?: (v: string) => void
  detailSearch?: React.ReactNode

  onReset?: () => void
  onSearch?: () => void
}

export default function SearchPanel({
  children,
  keywordPlaceholder,
  keyword,
  onKeywordChange,
  detailSearch,
  onReset,
  onSearch,
}: SearchPanelProps) {
  const [detailOpen, setDetailOpen] = useState<boolean>(false)

  const keywordId = useId()

  return (
    <form
      className="mt-5 rounded-md border border-gray-100 bg-white p-5"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.()
      }}
    >
      <div className="flex items-end gap-3">
        <div className="grid flex-1 grid-cols-[repeat(auto-fill,12.5rem)] gap-3">
          {children}
          {keywordPlaceholder && (
            <Field>
              <FieldLabel htmlFor={keywordId}>검색어</FieldLabel>
              <Input
                id={keywordId}
                value={keyword}
                placeholder={keywordPlaceholder}
                onChange={(e) => onKeywordChange?.(e.target.value)}
              />
            </Field>
          )}
        </div>
        <div className="flex shrink-0 gap-1">
          {detailSearch && (
            <Button
              type="button"
              variant="outline"
              aria-expanded={detailOpen}
              onClick={() => setDetailOpen((prev) => !prev)}
            >
              상세조건
              {detailOpen ? <ChevronUp /> : <ChevronDown />}
            </Button>
          )}
          <Button type="button" variant="outline" size="icon" onClick={onReset} aria-label="초기화">
            <RotateCcw />
          </Button>
          <Button type="submit" className="px-4">
            조회
          </Button>
        </div>
      </div>
      {detailSearch && detailOpen && (
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,12.5rem)] gap-3 border-t pt-4">
          {detailSearch}
        </div>
      )}
    </form>
  )
}
