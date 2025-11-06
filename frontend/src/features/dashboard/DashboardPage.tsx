import { ArrowUpRight, BarChart3, Clock, Flame, Inbox } from 'lucide-react'
import type {
  AgentPerformance,
  NotificationItem,
  Ticket,
  TicketSummaryMetrics,
  TicketTrendPoint,
} from '../../types'
import { formatDateTime, formatDurationHours } from '../../lib/utils'
import { TicketStatusBadge } from '../../components/tickets/TicketStatusBadge.tsx'
import { TicketPriorityBadge } from '../../components/tickets/TicketPriorityBadge.tsx'
import { TicketTrendChart } from '../../components/charts/TicketTrendChart.tsx'
import { PriorityDistributionChart } from '../../components/charts/PriorityDistributionChart.tsx'
import { AgentPerformanceCard } from '../../components/charts/AgentPerformanceCard.tsx'
import { Link } from 'react-router-dom'

interface DashboardPageProps {
  summary: TicketSummaryMetrics
  trend: TicketTrendPoint[]
  agents: AgentPerformance[]
  tickets: Ticket[]
  notifications: NotificationItem[]
}

const quickStats = (
  summary: TicketSummaryMetrics,
): Array<{ label: string; value: string; change: string; icon: React.ReactNode; accent: string }> => [
  {
    label: 'Total Tickets',
    value: summary.total.toString(),
    change: '+12% vs last month',
    icon: <Inbox className="h-6 w-6" />,
    accent: 'bg-primary-500/10 text-primary-500',
  },
  {
    label: 'Avg Response Time',
    value: formatDurationHours(summary.averageResponseHours),
    change: 'SLA target: 4h',
    icon: <Clock className="h-6 w-6" />,
    accent: 'bg-slate-900 text-white',
  },
  {
    label: 'Tickets Resolved',
    value: summary.resolved.toString(),
    change: `${summary.resolved >= summary.open ? '+18%' : '-3%'} vs last month`,
    icon: <BarChart3 className="h-6 w-6" />,
    accent: 'bg-success/15 text-success',
  },
  {
    label: 'Urgent Tickets',
    value: summary.priorityBreakdown.urgent?.toString() ?? '0',
    change: 'Requires leadership focus',
    icon: <Flame className="h-6 w-6" />,
    accent: 'bg-danger/15 text-danger',
  },
]

export const DashboardPage = ({ summary, trend, agents, tickets, notifications }: DashboardPageProps) => (
  <div className="space-y-8">
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {quickStats(summary).map((stat) => (
        <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{stat.change}</p>
            </div>
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.accent}`}>{stat.icon}</div>
          </div>
        </div>
      ))}
    </section>

    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900 lg:col-span-2">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Ticket volume</p>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Trends over the last 6 months
            </h2>
          </div>
          <Link
            to="/tickets"
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:-translate-y-0.5"
          >
            View all
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </header>
        <div className="mt-6 h-72">
          <TicketTrendChart data={trend} />
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
          Priority distribution
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Urgent incidents represent
          <span className="font-semibold text-danger">
            {' '}
            {summary.total > 0
              ? Math.round((summary.priorityBreakdown.urgent / summary.total) * 100)
              : 0}
            %
          </span>{' '}
          of all tickets this period.
        </p>
        <div className="mt-6 h-64">
          <PriorityDistributionChart data={summary.priorityBreakdown} />
        </div>
      </div>
    </section>

    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Recent tickets</h3>
            <p className="text-sm text-slate-500">Latest escalations needing attention</p>
          </div>
          <Link to="/tickets" className="text-sm font-semibold text-primary-500 hover:underline">
            Manage tickets
          </Link>
        </header>
        <div className="mt-6 space-y-4">
          {tickets.map((ticket) => (
            <Link
              to={`/tickets/${ticket.ticketId}`}
              key={ticket.ticketId}
              className="flex items-start justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-primary-200 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{ticket.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ticket.ticketId}</p>
                <div className="mt-2 flex items-center gap-2">
                  <TicketStatusBadge status={ticket.status} />
                  <TicketPriorityBadge priority={ticket.priority} />
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Updated {formatDateTime(ticket.updatedAt)}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Notification center</h3>
        <p className="text-sm text-slate-500">Updates across your assignment queue</p>
        <div className="mt-6 space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="font-medium text-slate-900 dark:text-white">{notification.title}</p>
              <p className="text-sm text-slate-500">{notification.message}</p>
              <p className="text-xs text-slate-400">{formatDateTime(notification.createdAt)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Agent performance</h3>
          <p className="text-sm text-slate-500">Response efficiency across the service desk</p>
        </div>
        <Link to="/admin" className="text-sm font-semibold text-primary-500 hover:underline">
          View team insights
        </Link>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <AgentPerformanceCard key={agent.agentId} agent={agent} />
        ))}
      </div>
    </section>
  </div>
)
