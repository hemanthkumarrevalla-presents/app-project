import { useMemo, useState } from 'react'
import { Filter, Plus } from 'lucide-react'
import type { Ticket, User } from '../../types'
import { TicketStatusBadge } from '../../components/tickets/TicketStatusBadge'
import { TicketPriorityBadge } from '../../components/tickets/TicketPriorityBadge'
import { formatDateTime } from '../../lib/utils'
import { Link } from 'react-router-dom'

interface TicketsPageProps {
  tickets: Ticket[]
  users: User[]
}

const statusFilters = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Resolved', value: 'resolved' },
  { label: 'Closed', value: 'closed' },
] as const

const priorityFilters = [
  { label: 'All', value: 'all' },
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
  { label: 'Urgent', value: 'urgent' },
] as const

export const TicketsPage = ({ tickets, users }: TicketsPageProps) => {
  const [statusFilter, setStatusFilter] = useState<(typeof statusFilters)[number]['value']>('all')
  const [priorityFilter, setPriorityFilter] = useState<(typeof priorityFilters)[number]['value']>('all')
  const [query, setQuery] = useState('')

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter
      const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter
      const matchesQuery =
        query === '' ||
        ticket.title.toLowerCase().includes(query.toLowerCase()) ||
        ticket.ticketId.toLowerCase().includes(query.toLowerCase())

      return matchesStatus && matchesPriority && matchesQuery
    })
  }, [tickets, statusFilter, priorityFilter, query])

  const userLookup = useMemo(() => new Map(users.map((user) => [user.id, user])), [users])

  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">Tickets</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage support requests, apply filters, and review progress at a glance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/tickets/new"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" /> New ticket
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <Filter className="h-4 w-4" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by ticket ID or title"
                className="w-full border-0 bg-transparent placeholder:text-slate-400 focus:outline-none"
              />
            </label>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">Status</label>
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as (typeof statusFilters)[number]['value'])
              }
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm focus:border-primary-300 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {statusFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">Priority</label>
            <select
              value={priorityFilter}
              onChange={(event) =>
                setPriorityFilter(event.target.value as (typeof priorityFilters)[number]['value'])
              }
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm focus:border-primary-300 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {priorityFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-12 gap-4 border-b border-slate-200 pb-4 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:border-slate-800">
          <span className="col-span-4">Ticket</span>
          <span className="col-span-2">Reporter</span>
          <span className="col-span-2">Assignee</span>
          <span>Status</span>
          <span>Priority</span>
          <span className="text-right">Updated</span>
        </div>

        <div className="mt-4 space-y-4">
          {filteredTickets.map((ticket) => {
            const reporter = userLookup.get(ticket.reporterId)
            const assignee = ticket.assigneeId ? userLookup.get(ticket.assigneeId) : null

            return (
              <Link
                key={ticket.ticketId}
                to={`/tickets/${ticket.ticketId}`}
                className="grid grid-cols-12 items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-sm transition hover:border-primary-200 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="col-span-4">
                  <p className="font-semibold text-slate-900 dark:text-white">{ticket.title}</p>
                  <p className="text-xs text-slate-500">{ticket.ticketId}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {reporter ? `${reporter.firstName} ${reporter.lastName}` : 'N/A'}
                  </p>
                </div>
                <div className="col-span-2">
                  {assignee ? (
                    <div className="flex items-center gap-2">
                      <img src={assignee.avatarUrl} alt={assignee.firstName} className="h-8 w-8 rounded-full" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        {assignee.firstName} {assignee.lastName}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs uppercase tracking-wide text-slate-400">Unassigned</span>
                  )}
                </div>
                <div>
                  <TicketStatusBadge status={ticket.status} />
                </div>
                <div>
                  <TicketPriorityBadge priority={ticket.priority} />
                </div>
                <div className="text-right text-xs text-slate-500">{formatDateTime(ticket.updatedAt)}</div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
