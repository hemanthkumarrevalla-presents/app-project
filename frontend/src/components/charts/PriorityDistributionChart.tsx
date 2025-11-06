import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { TicketPriority } from '../../types'

interface PriorityDistributionChartProps {
  data: Record<TicketPriority, number>
}

const COLORS: Record<TicketPriority, string> = {
  low: '#1DB68B',
  medium: '#0B63F6',
  high: '#F6A609',
  urgent: '#EF5DA8',
}

export const PriorityDistributionChart = ({ data }: PriorityDistributionChartProps) => {
  const chartData = (Object.keys(data) as TicketPriority[]).map((key) => ({
    name: key,
    value: data[key],
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip
          contentStyle={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: 'none',
            borderRadius: '12px',
            color: '#fff',
          }}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={4}
          cornerRadius={8}
        >
          {chartData.map((entry) => (
            <Cell key={entry.name} fill={COLORS[entry.name as TicketPriority]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}
