import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TicketTrendPoint } from '../../types'

interface TicketTrendChartProps {
  data: TicketTrendPoint[]
}

export const TicketTrendChart = ({ data }: TicketTrendChartProps) => (
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
      <defs>
        <linearGradient id="createdGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="rgb(11, 99, 246)" stopOpacity={0.35} />
          <stop offset="95%" stopColor="rgb(11, 99, 246)" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="rgb(29, 182, 139)" stopOpacity={0.35} />
          <stop offset="95%" stopColor="rgb(29, 182, 139)" stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
      <XAxis dataKey="month" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
      <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
      <Tooltip
        cursor={{ stroke: 'rgba(148, 163, 184, 0.3)' }}
        contentStyle={{
          background: 'rgba(15, 23, 42, 0.85)',
          border: 'none',
          borderRadius: '12px',
          color: '#fff',
        }}
      />
      <Area type="monotone" dataKey="created" stroke="#0B63F6" strokeWidth={2.5} fill="url(#createdGradient)" />
      <Area type="monotone" dataKey="resolved" stroke="#1DB68B" strokeWidth={2.5} fill="url(#resolvedGradient)" />
    </AreaChart>
  </ResponsiveContainer>
)
