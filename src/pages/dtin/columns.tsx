import { hasFlag } from 'country-flag-icons'
import * as Flags from 'country-flag-icons/react/3x2'
import type { ColumnDef } from '@tanstack/react-table'
import type { DtinItem, DtinStatus } from '@/types/dtin'
import { format } from 'date-fns'
import { ORDER_STATUS_OPTIONS } from '@/constants/options'
import StatusBadge from '@/components/StatusBadge'

const statusOrder = (status: DtinStatus) => {
  const index = ORDER_STATUS_OPTIONS.findIndex((o) => o.value === status)

  return index === -1 ? ORDER_STATUS_OPTIONS.length : index
}

// const toDateTime = (v?: number | null) => (v ? format(new Date(v * 1000), 'yyyy-MM-dd HH:mm') : '')
// 날짜와 시각을 두 줄로 그린다. 값이 없으면 빈칸
const toDateTime = (v?: number | null) => {
  if (!v) return ''

  const date = new Date(v * 1000)

  return (
    <div>
      <div>{format(date, 'yyyy-MM-dd')}</div>
      <div className="text-xs text-muted-foreground">{format(date, 'HH:mm')}</div>
    </div>
  )
}

const regionNames = new Intl.DisplayNames(['ko'], { type: 'region' })

// 국가 코드를 한글 이름으로 바꾼다. 바꿀 수 없는 코드는 그대로 돌려준다
const toCountryName = (code: string) => {
  try {
    return regionNames.of(code) ?? code
  } catch {
    return code
  }
}

export const dtinColumns: ColumnDef<DtinItem>[] = [
  {
    accessorKey: 'ganNo',
    header: '주문번호',
    meta: { align: 'center' },
    size: 260,
  },
  { accessorKey: 'dataId', header: '접수번호', meta: { align: 'center' }, size: 200 },
  {
    accessorKey: 'status',
    header: '입고상태',
    meta: { align: 'center' },
    sortingFn: (a, b) => statusOrder(a.original.status) - statusOrder(b.original.status),
    cell: ({ row }) => {
      const status = row.original.status
      const label = ORDER_STATUS_OPTIONS.find((o) => o.value === status)?.label ?? status

      return <StatusBadge status={status}>{label}</StatusBadge>
    },
  },
  {
    accessorKey: 'cntyCd',
    header: '국가',
    meta: { align: 'center' },
    cell: ({ row }) => {
      const code = row.original.cntyCd
      const Flag = hasFlag(code) ? Flags[code as keyof typeof Flags] : null
      return (
        <div className="flex items-center gap-1.5">
          {Flag && <Flag className="h-3 w-4.5 ring-1 ring-black/10" />}
          {toCountryName(code)}
        </div>
      )
    },
  },
  { accessorKey: 'wmsLinkName', header: 'WMS LINK', meta: { align: 'center' } },
  {
    accessorKey: 'dataRegDt',
    header: '입고 접수일',
    meta: { align: 'center' },
    cell: ({ row }) => toDateTime(row.original.dataRegDt),
  },
  {
    id: 'arvDt',
    accessorFn: (row) => row.arvDt || undefined,
    header: '창고 도착일',
    meta: { align: 'center' },
    sortUndefined: 'last',
    cell: ({ getValue }) => toDateTime(getValue<number | undefined>()),
  },
  {
    id: 'dataUpdDt',
    accessorFn: (row) => (row.status === 'COMPLETED' ? row.dataUpdDt || undefined : undefined),
    header: '입고 완료일',
    meta: { align: 'center' },
    sortUndefined: 'last',
    cell: ({ getValue }) => toDateTime(getValue<number | undefined>()),
  },
]
