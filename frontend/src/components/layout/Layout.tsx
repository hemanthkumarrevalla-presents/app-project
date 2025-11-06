import type { ReactNode } from 'react'
import { useState } from 'react'
import { Menu, Moon, Sun } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { NotificationsPanel } from '../../features/notifications/NotificationsPanel'
import type { NotificationItem, User } from '../../types'
import { cn } from '../../lib/utils'

interface LayoutProps {
  users: User[]
  notifications: NotificationItem[]
  darkMode: boolean
  onToggleDarkMode: () => void
  children: ReactNode
}

const navigation = [
  { name: 'Dashboard', to: '/' },
  { name: 'Tickets', to: '/tickets' },
  { name: 'Admin', to: '/admin' },
  { name: 'Notifications', to: '/notifications' },
]

export const Layout = ({ users, notifications, children, darkMode, onToggleDarkMode }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const currentUser = users[0]

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950">
      <div className="flex min-h-screen">
        <aside className={cn(
          'fixed inset-y-0 left-0 z-30 w-72 transform bg-white/90 px-6 py-8 shadow-lg backdrop-blur transition duration-200 ease-in-out dark:bg-slate-900/95 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}>
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white shadow-md">
                AD
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">AeroDesk</p>
                <p className="text-xs text-slate-500">Help Center Command</p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-primary-200 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 lg:hidden"
            >
              <span className="sr-only">Close sidebar</span>
              <Menu className="h-5 w-5 rotate-180" />
            </button>
          </div>

          <nav className="mt-12 space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all',
                    isActive
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                      : 'text-slate-500 hover:bg-primary-50 hover:text-primary-500 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white',
                  )
                }
                onClick={() => setSidebarOpen(false)}
              >
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-card dark:bg-slate-800">
              <p className="text-sm text-slate-300">Current SLA</p>
              <p className="mt-2 text-lg font-semibold">94% compliance</p>
              <p className="mt-1 text-xs text-slate-400">+4.2% vs last month</p>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col lg:pl-72">
          <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/90 backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/80">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-primary-200 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 lg:hidden"
                >
                  <span className="sr-only">Open navigation</span>
                  <Menu className="h-5 w-5" />
                </button>
                <div>
                  <p className="text-sm font-medium text-slate-500">Welcome back</p>
                  <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{currentUser.firstName} {currentUser.lastName}</h1>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-primary-200 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 dark:border-slate-700 dark:bg-slate-900"
                >
                  <span className="sr-only">Toggle theme</span>
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>

                <NotificationsPanel notifications={notifications} inline />

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 pr-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.firstName}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {currentUser.firstName} {currentUser.lastName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{currentUser.role.toUpperCase()}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-6 pb-16 pt-8">
            <div className="mx-auto max-w-7xl space-y-8">
              {children}
            </div>
          </main>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  )
}
