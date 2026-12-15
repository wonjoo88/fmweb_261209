import { Badge } from './ui/badge'
import { cn } from 'cn'

export type Status = 'PLAN' | 'STANDBY' | 'WORK' | 'COMPLETED' | 'CANCELED' | 'UNKNOW'

const STATUS_STYLE: Record<Status, { badge: string; dot: string }> = {
  PLAN: { badge: 'border-sky-200 bg-sky-50 text-sky-800', dot: 'bg-sky-500' },
  STANDBY: { badge: 'border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  WORK: { badge: 'border-violet-200 bg-violet-50 text-violet-800', dot: 'bg-violet-500' },
  COMPLETED: { badge: 'border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-500' },
  CANCELED: { badge: 'border-red-200 bg-red-50 text-red-800', dot: 'bg-red-500' },
  UNKNOW: { badge: 'border-gray-200 bg-gray-50 text-gray-600', dot: 'bg-gray-400' },
}

interface StatusBadgeProps {
  status: Status
  dot?: boolean
  children: React.ReactNode
}

export default function StatusBadge({ status, dot, children }: StatusBadgeProps) {
  const style = STATUS_STYLE[status]

  return (
    <Badge variant="outline" className={cn('rounded-sm font-semibold', style.badge)}>
      {dot && <span className={cn('size-1.5 rounded-full', style.dot)} />}
      {children}
    </Badge>
  )
}
