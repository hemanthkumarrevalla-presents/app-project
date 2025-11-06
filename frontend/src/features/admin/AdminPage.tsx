import { ArrowUpRight, ShieldCheck, Users } from 'lucide-react'
import type { AgentPerformance, User } from '../../types'
import { cn, formatDate } from '../../lib/utils'

interface AdminPageProps {
  users: User[]
  agents: AgentPerformance[]
}

const roleStyles: Record<User['role'], string> = {
  admin: 'bg-primary-500/10 text-primary-500',
  agent: 'bg-emerald-500/10 text-emerald-500',
  user: 'bg-slate-200 text-slate-600',
}

export const AdminPage = ({ users, agents }: AdminPageProps) => {
  const activeAgents = users.filter((user) => user.role === 'agent' && user.active).length
  const inactiveUsers = users.filter((user) => !user.active).length

  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Team insights</p>
            <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
              Admin control center
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage agents, roles, and audit ticket resolution performance.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:-translate-y-0.5">
            <ShieldCheck className="h-4 w-4" /> Invite teammate
          </button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-primary-500/10 p-2 text-primary-500">
              <Users className="h-6 w-6" />
            </span>
            <ArrowUpRight className="h-5 w-5 text-primary-400" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Active agents</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-white">
            {activeAgents}
          </p>
          <p className="text-xs text-slate-400">Across regions and time zones</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-emerald-500/10 p-2 text-emerald-500">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <ArrowUpRight className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Average CSAT</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-white">
            {Math.round(
              agents.reduce((acc, agent) => acc + agent.satisfaction, 0) / Math.max(1, agents.length),
            )}
            %
          </p>
          <p className="text-xs text-slate-400">Q4 satisfaction scores</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-rose-500/10 p-2 text-rose-500">
              <Users className="h-6 w-6" />
            </span>
            <ArrowUpRight className="h-5 w-5 text-rose-400" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Inactive accounts</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-white">
            {inactiveUsers}
          </p>
          <p className="text-xs text-slate-400">Review and deactivate unused seats</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Team roster</h3>
            <p className="text-sm text-slate-500">Filter by department, status, or role.</p>
          </div>
          <button className="text-sm font-semibold text-primary-500 hover:underline">Export CSV</button>
        </header>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-900/60">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm dark:divide-slate-800 dark:bg-slate-900/60">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatarUrl} alt={user.firstName} className="h-9 w-9 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-xs text-slate-500">Joined {formatDate('2025-06-01')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-300">{user.email}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-300">{user.department}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-300">{user.location}</td>
                  <td className="px-6 py-4">
                    <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', roleStyles[user.role])}>
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize',
                        user.active
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300',
                      )}
                    >
                      {user.active ? 'active' : 'inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Agent leaderboard</h3>
            <p className="text-sm text-slate-500">Track performance metrics to recognize top agents.</p>
          </div>
          <button className="text-sm font-semibold text-primary-500 hover:underline">Schedule report</button>
        </header>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent) => (
            <div
              key={agent.agentId}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{agent.name}</p>
                  <p className="text-xs text-slate-500">Tickets closed • {agent.ticketsClosed}</p>
                </div>
                <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-500">
                  {agent.avgResponseHours}h avg
                </span>
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>CSAT: {agent.satisfaction}%</span>
                <span>Trend: +3.2%</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
