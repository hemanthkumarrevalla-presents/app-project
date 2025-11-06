import { Activity, ArrowRight } from 'lucide-react'
import type { AgentPerformance } from '../../types'

interface AgentPerformanceCardProps {
  agent: AgentPerformance
}

export const AgentPerformanceCard = ({ agent }: AgentPerformanceCardProps) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800/60 dark:bg-slate-900/60">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">Agent</p>
        <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{agent.name}</p>
      </div>
      <span className="rounded-xl bg-primary-500/10 p-2 text-primary-500">
        <Activity className="h-5 w-5" />
      </span>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm text-slate-600 dark:text-slate-300">
      <div>
        <p className="text-xs text-slate-400">Closed</p>
        <p className="mt-1 text-base font-semibold">{agent.ticketsClosed}</p>
      </div>
      <div>
        <p className="text-xs text-slate-400">Avg response</p>
        <p className="mt-1 text-base font-semibold">{agent.avgResponseHours}h</p>
      </div>
      <div>
        <p className="text-xs text-slate-400">CSAT</p>
        <p className="mt-1 text-base font-semibold">{agent.satisfaction}%</p>
      </div>
    </div>
    <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-300 hover:text-primary-500 dark:border-slate-700 dark:text-slate-300">
      View profile <ArrowRight className="h-4 w-4" />
    </button>
  </div>
)
