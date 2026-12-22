import { cn } from 'cn'
import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[]
  data: TData[]
}

export default function DataTable<TData>({ columns, data }: DataTableProps<TData>) {
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() })

  return (
    <Table className="mt-5 grid" style={{ minWidth: table.getTotalSize() }}>
      <TableHeader className="grid [&_tr]:border-0">
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className="flex hover:bg-transparent">
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                style={{ width: header.getSize() }}
                className="flex shrink-0 items-center justify-center text-xs text-muted-foreground"
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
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
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
