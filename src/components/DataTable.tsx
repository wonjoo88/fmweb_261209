import { cn } from 'cn'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnSizingState,
} from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[]
  data: TData[]
  persistKey?: string
}

// 저장소에 쓸 이름. accessToken, user 같은 다른 값과 겹치지 않게 앞에 붙인다
const toStorageKey = (persistKey: string) => `columnSizing:${persistKey}`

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

export default function DataTable<TData>({ columns, data, persistKey }: DataTableProps<TData>) {
  const [columnSizing, setColumnSizing] = useState(() => loadColumnSizing(persistKey))

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    sortDescFirst: false,
    columnResizeMode: 'onChange',
    defaultColumn: { minSize: 80 },
    state: { columnSizing },
    onColumnSizingChange: setColumnSizing,
  })

  useEffect(() => {
    if (!persistKey) return

    saveColumnSizing(persistKey, columnSizing)
  }, [persistKey, columnSizing])

  return (
    <div className="mt-5">
      <div className="mb-2 flex justify-end">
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
      <Table className="grid" style={{ minWidth: table.getTotalSize() }}>
        <TableHeader className="grid [&_tr]:border-0">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="flex hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  style={{ width: header.getSize() }}
                  className="relative flex shrink-0 items-center justify-center text-xs text-muted-foreground"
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
              <TableRow
                key={row.id}
                className="flex rounded-xl border-0 bg-white shadow-xs hover:bg-white"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    style={{ width: cell.column.getSize() }}
                    className={cn(
                      'flex shrink-0 items-center py-4',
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
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
