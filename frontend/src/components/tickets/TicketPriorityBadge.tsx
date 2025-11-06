import type { TicketPriority } from '../../types'
import { cn } from '../../lib/utils'

const priorityStyles: Record<TicketPriority, string> = {
  low: 'bg-emerald-50 text-emerald-600 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-200',
  medium: 'bg-sky-50 text-sky-600 ring-sky-100 dark:bg-sky-500/10 dark:text-sky-200',
  high: 'bg-amber-50 text-amber-600 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-200',
  urgent: 'bg-rose-50 text-rose-600 ring-rose-100 dark:bg-rose-500/10 dark:text-rose-200',
}

const priorityLabel: Record<TicketPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
}

interface TicketPriorityBadgeProps {
  priority: TicketPriority
}

export const TicketPriorityBadge = ({ priority }: TicketPriorityBadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset transition',
      priorityStyles[priority],
    )}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
    {priorityLabel[priority]}
  </span>
)
