import type { TicketStatus } from '../../types'
import { cn } from '../../lib/utils'

const statusStyles: Record<TicketStatus, string> = {
  open: 'bg-primary-50 text-primary-600 ring-primary-100 dark:bg-primary-500/10 dark:text-primary-200',
  in_progress: 'bg-amber-50 text-amber-600 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-200',
  resolved: 'bg-emerald-50 text-emerald-600 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-200',
  closed: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700/40 dark:text-slate-200',
}

const statusLabel: Record<TicketStatus, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  closed: 'Closed',
}

interface TicketStatusBadgeProps {
  status: TicketStatus
}

export const TicketStatusBadge = ({ status }: TicketStatusBadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset transition',
      statusStyles[status],
    )}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
    {statusLabel[status]}
  </span>
)
