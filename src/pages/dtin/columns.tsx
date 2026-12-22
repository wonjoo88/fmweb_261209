import { hasFlag } from 'country-flag-icons'
import * as Flags from 'country-flag-icons/react/3x2'
import type { ColumnDef } from '@tanstack/react-table'
import type { DtinItem } from '@/types/dtin'
import { format } from 'date-fns'
import { ORDER_STATUS_OPTIONS } from '@/constants/options'
import StatusBadge from '@/components/StatusBadge'

const toDateTime = (v?: number | null) => (v ? format(new Date(v * 1000), 'yyyy-MM-dd HH:mm') : '')

export const dtinColumns: ColumnDef<DtinItem>[] = [
  { accessorKey: 'ganNo', header: '주문번호' },
  { accessorKey: 'dataId', header: '접수번호' },
  {
    accessorKey: 'status',
    header: '입고상태',
    cell: ({ row }) => {
      const status = row.original.status
      const label = ORDER_STATUS_OPTIONS.find((o) => o.value === status)?.label ?? status

      return <StatusBadge status={status}>{label}</StatusBadge>
    },
  },
  {
    accessorKey: 'cntyCd',
    header: '국가',
    cell: ({ row }) => {
      const code = row.original.cntyCd
      const Flag = hasFlag(code) ? Flags[code as keyof typeof Flags] : null
      return (
        <div className="flex items-center gap-1.5">
          {Flag && <Flag className="h-3 w-4.5 ring-1 ring-black/10" />}
          {code}
        </div>
      )
    },
  },
  { accessorKey: 'wmsLinkName', header: 'WMS LINK' },
  {
    accessorKey: 'dataRegDt',
    header: '입고 접수일',
    cell: ({ row }) => toDateTime(row.original.dataRegDt),
  },
  {
    accessorKey: 'arvDt',
    header: '창고 도착일',
    cell: ({ row }) => toDateTime(row.original.arvDt),
  },
  {
    accessorKey: 'dataUpdDt',
    header: '입고 완료일',
    cell: ({ row }) =>
      row.original.status === 'COMPLETED' ? toDateTime(row.original.dataUpdDt) : '',
  },
]
