import { cn } from 'cn'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnOrderState,
  type ColumnSizingState,
  type ExpandedState,
} from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { ArrowDown, ArrowUp, Download, Minus, Plus } from 'lucide-react'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from './ui/button'

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[]
  data: TData[]
  totalNum: number
  persistKey?: string
  getRowId?: (row: TData) => string // 줄을 구분하는 값. 펼침 상태를 이 값으로 기억한다
  renderDetail?: (row: TData) => ReactNode // 넘기면 줄마다 + 버튼이 생기고, 펼치면 이 내용을 그린다
  rowExcelDown?: (row: TData) => void
}

const ROW_BUTTON_SLOT = 32 // 줄 앞 버튼 하나가 차지하는 너비
const ROW_BUTTON_PADDING = 24 // 버튼 칸의 좌우 여백

// 저장소에 쓸 이름. accessToken, user 같은 다른 값과 겹치지 않게 앞에 붙인다
const toStorageKey = (persistKey: string) => `columnSizing:${persistKey}`
const toOrderStorageKey = (persistKey: string) => `columnOrder:${persistKey}`

// 저장해 둔 열 너비 읽기. 없거나 읽을 수 없으면 빈 객체
const loadColumnSizing = (persistKey?: string): ColumnSizingState => {
  if (!persistKey) return {}

  try {
    const saved = JSON.parse(localStorage.getItem(toStorageKey(persistKey)) ?? '{}')

    // 객체가 아닌 값(null 등)이 들어 있으면 쓰지 않는다
    return saved && typeof saved === 'object' ? saved : {}
  } catch {
    return {}
  }
}

// 열 너비 저장하기
const saveColumnSizing = (persistKey: string, columnSizing: ColumnSizingState) => {
  localStorage.setItem(toStorageKey(persistKey), JSON.stringify(columnSizing))
}

// 저장해둔 순서 읽기.
const loadColumnOrder = (persistKey?: string): ColumnOrderState => {
  if (!persistKey) return []

  try {
    const saved = JSON.parse(localStorage.getItem(toOrderStorageKey(persistKey)) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// 열 순서 저장하기
const saveColumnOrder = (persistKey: string, columnOrder: ColumnOrderState) => {
  localStorage.setItem(toOrderStorageKey(persistKey), JSON.stringify(columnOrder))
}

export default function DataTable<TData>({
  columns,
  data,
  totalNum,
  persistKey,
  getRowId,
  renderDetail,
  rowExcelDown,
}: DataTableProps<TData>) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // 목록이 바뀌면(조회, 페이지 이동) 표 안쪽 스크롤을 맨 위로 올린다
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [data])

  const [columnSizing, setColumnSizing] = useState(() => loadColumnSizing(persistKey))
  // const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([]) // 빈 배열이면 열 정의 순서
  const [columnOrder, setColumnOrder] = useState(() => loadColumnOrder(persistKey)) // 빈 배열이면 열 정의 순서
  const [draggingId, setDraggingId] = useState<string | null>(null) // 끌고 있는 열
  const [dragOverId, setDragOverId] = useState<string | null>(null) // 그 아래에 있는 열

  const [expanded, setExpanded] = useState<ExpandedState>({}) // 펼친 줄. { 줄 id: true }

  // 줄 맨 앞 버튼 칸의 너비. 버튼이 하나면 56, 둘이면 88, 없으면 0(칸을 그리지 않는다)
  const buttonCount = (renderDetail ? 1 : 0) + (rowExcelDown ? 1 : 0)
  const leadWidth = buttonCount > 0 ? buttonCount * ROW_BUTTON_SLOT + ROW_BUTTON_PADDING : 0

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    sortDescFirst: false,
    columnResizeMode: 'onChange',
    defaultColumn: { minSize: 80 },
    getRowId,
    getRowCanExpand: () => Boolean(renderDetail), // 상세 내용이 있을 때만 펼칠 수 있다
    state: { columnSizing, columnOrder, expanded },
    onExpandedChange: setExpanded,
    onColumnSizingChange: setColumnSizing,
    onColumnOrderChange: setColumnOrder,
  })

  // 끌던 열을 놓은 열의 자리로 옮긴다.
  const moveColumn = (fromId: string, toId: string) => {
    const order = table.getAllLeafColumns().map((column) => column.id)
    const from = order.indexOf(fromId)
    const to = order.indexOf(toId)

    if (from === -1 || to === -1 || from === to) return

    const [moved] = order.splice(from, 1)
    order.splice(to, 0, moved)
    setColumnOrder(order)
  }

  useEffect(() => {
    if (!persistKey) return

    saveColumnSizing(persistKey, columnSizing)
  }, [persistKey, columnSizing])

  useEffect(() => {
    if (!persistKey) return

    saveColumnOrder(persistKey, columnOrder)
  }, [persistKey, columnOrder])

  return (
    <div className="mt-5 flex min-h-0 flex-1 flex-col">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-sm">총 {totalNum.toLocaleString()}건</div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={columnOrder.length === 0}
            onClick={() => table.resetColumnOrder()}
          >
            열 순서 초기화
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={Object.keys(columnSizing).length === 0}
            onClick={() => table.resetColumnSizing()}
          >
            열 너비 초기화
          </Button>
        </div>
      </div>
      <Table
        container={{ ref: scrollRef, className: 'min-h-64 flex-1' }}
        className="mt-5 grid"
        style={{ minWidth: table.getTotalSize() + leadWidth }}
      >
        <TableHeader className="sticky top-0 z-10 grid bg-gray-50 py-2 [&_tr]:border-0">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="flex hover:bg-transparent">
              {leadWidth > 0 && <TableHead style={{ width: leadWidth }} className="shrink-0" />}
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  style={{ width: header.getSize() }}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move'
                    e.dataTransfer.setData('application/x-column', header.column.id)
                    setDraggingId(header.column.id)
                  }}

                  onDragEnd={() => {
                    setDraggingId(null)
                    setDragOverId(null)
                  }}

                  onDragOver={(e) => {
                    if (!draggingId) return

                    e.preventDefault()
                    setDragOverId(header.column.id)
                  }}

                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setDragOverId(null)
                    }
                  }}
                  onDrop={(e) => {
                    if (!draggingId) return
                    e.preventDefault()
                    moveColumn(draggingId, header.column.id)
                  }}
                  className={cn(
                    'relative flex shrink-0 cursor-grab items-center px-4 text-xs text-muted-foreground',
                    header.column.columnDef.meta?.align === 'center' && 'justify-center',
                    header.column.columnDef.meta?.align === 'right' && 'justify-end',
                    draggingId === header.column.id && 'opacity-50',
                    dragOverId === header.column.id &&
                      draggingId !== header.column.id &&
                      'rounded-md bg-primary/10',
                  )}
                >
                  <button
                    type="button"
                    disabled={!header.column.getCanSort()}
                    onClick={header.column.getToggleSortingHandler()}
                    className="flex cursor-pointer items-center gap-1"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === 'asc' && <ArrowUp className="size-3" />}
                    {header.column.getIsSorted() === 'desc' && <ArrowDown className="size-3" />}
                  </button>
                  {header.column.getCanResize() && (
                    <div
                      draggable
                      onDragStart={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      onDoubleClick={() => header.column.resetSize()}
                      className={cn(
                        'absolute top-0 right-0 h-full w-1.5 cursor-col-resize touch-none select-none after:absolute after:top-1/4 after:right-0 after:h-1/2 after:w-px',
                        header.column.getIsResizing()
                          ? 'after:bg-primary'
                          : 'after:bg-gray-300 hover:after:bg-gray-500',
                      )}
                    />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="grid gap-2">
          {table.getRowModel().rows.length === 0 ? (
            <TableRow className="flex rounded-xl border-0 bg-white hover:bg-white">
              <TableCell className="flex h-24 w-full items-center justify-center">
                표시할 정보 없음
              </TableCell>
            </TableRow>
          ) : (
            table.getRowModel().rows.map((row) => (
              <Fragment key={row.id}>
                <TableRow className="flex rounded-xl border-0 bg-white shadow-xs hover:bg-white has-aria-expanded:bg-violet-100">
                  {leadWidth > 0 && (
                    <TableCell
                      style={{ width: leadWidth }}
                      className="flex shrink-0 items-center justify-center gap-1 py-4"
                    >
                      {renderDetail && (
                        <button
                          type="button"
                          aria-label={row.getIsExpanded() ? '접기' : '펼치기'}
                          aria-expanded={row.getIsExpanded()}
                          onClick={row.getToggleExpandedHandler()}
                          className="flex size-6 cursor-pointer items-center justify-center rounded-full hover:bg-black/5"
                        >
                          {row.getIsExpanded() ? (
                            <Minus className="size-4" />
                          ) : (
                            <Plus className="size-4" />
                          )}
                        </button>
                      )}
                      {rowExcelDown && (
                        <button
                          type="button"
                          aria-label="엑셀 다운로드"
                          onClick={() => rowExcelDown(row.original)}
                          className="flex size-6 cursor-pointer items-center justify-center rounded-md border bg-white text-emerald-600 hover:bg-muted"
                        >
                          <Download className="size-3.5" />
                        </button>
                      )}
                    </TableCell>
                  )}

                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: cell.column.getSize() }}
                      className={cn(
                        'flex shrink-0 items-center px-4 py-3.5',
                        cell.column.columnDef.meta?.align === 'center' && 'justify-center',
                        cell.column.columnDef.meta?.align === 'right' && 'justify-end',
                      )}
                    >
                      <div className="truncate">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
                {renderDetail && row.getIsExpanded() && (
                  <TableRow className="flex border-0 hover:bg-transparent">
                    <TableCell className="w-full px-5 py-3 whitespace-normal">
                      {renderDetail(row.original)}
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
