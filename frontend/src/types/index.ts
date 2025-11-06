export type UserRole = 'admin' | 'agent' | 'user'
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  avatarUrl: string
  department: string
  location: string
  active: boolean
}

export interface TimelineEvent {
  id: string
  label: string
  actor: string
  timestamp: string
  type: 'status_change' | 'assignment' | 'comment' | 'created'
}

export interface TicketComment {
  id: string
  authorId: string
  author: string
  body: string
  createdAt: string
  isInternal: boolean
}

export interface Ticket {
  id: string
  ticketId: string
  title: string
  description: string
  category: string
  priority: TicketPriority
  status: TicketStatus
  reporterId: string
  assigneeId: string | null
  attachments: Array<{ name: string; url: string }>
  tags: string[]
  createdAt: string
  updatedAt: string
  responses: TicketComment[]
  timeline: TimelineEvent[]
  slaDueAt?: string
}

export interface NotificationItem {
  id: string
  userId: string
  title: string
  message: string
  type: 'ticket_update' | 'new_assignment' | 'comment'
  resourceRef: { kind: 'ticket'; id: string }
  isRead: boolean
  createdAt: string
}

export interface TicketSummaryMetrics {
  total: number
  open: number
  inProgress: number
  resolved: number
  closed: number
  averageResponseHours: number
  priorityBreakdown: Record<TicketPriority, number>
}

export interface TicketTrendPoint {
  month: string
  created: number
  resolved: number
}

export interface AgentPerformance {
  agentId: string
  name: string
  ticketsClosed: number
  avgResponseHours: number
  satisfaction: number
}
