import { Bell, Check, Clock4 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { NotificationItem } from '../../types'
import { formatDateTime } from '../../lib/utils'
import { cn } from '../../lib/utils'

interface NotificationsPanelProps {
  notifications: NotificationItem[]
  inline?: boolean
}

export const NotificationsPanel = ({ notifications, inline = false }: NotificationsPanelProps) => {
  const unread = notifications.filter((notification) => !notification.isRead)

  if (inline) {
    return (
      <Link
        to="/notifications"
        className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-primary-300 hover:text-primary-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
      >
        <Bell className="h-5 w-5" />
        {unread.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] text-white">
            {unread.length}
          </span>
        )}
        Alerts
      </Link>
    )
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            Notification center
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Updates across your workspace</p>
        </div>
        <Link
          to="/tickets"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-500 dark:border-slate-700"
        >
          Go to tickets
        </Link>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={cn(
              'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80',
              !notification.isRead && 'border-primary-200 shadow-primary-500/10',
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
                  <Clock4 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{notification.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{notification.message}</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">{formatDateTime(notification.createdAt)}</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1 uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                {notification.type.replace('_', ' ')}
              </span>
              {notification.isRead ? (
                <span className="inline-flex items-center gap-1 text-success">
                  <Check className="h-4 w-4" /> Marked as read
                </span>
              ) : (
                <span className="text-primary-500">Awaiting action</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
