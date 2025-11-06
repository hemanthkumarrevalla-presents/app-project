import apiClient from './api-client'
import {
  agentPerformance as sampleAgentPerformance,
  notifications as sampleNotifications,
  ticketSummary as sampleTicketSummary,
  ticketTrend as sampleTicketTrend,
  tickets as sampleTickets,
  users as sampleUsers,
} from './sample-data'
import type {
  AgentPerformance,
  NotificationItem,
  Ticket,
  TicketComment,
  TicketSummaryMetrics,
  TicketTrendPoint,
  TimelineEvent,
  User,
} from '../types'

const mapTimelineEvent = (timeline: any): TimelineEvent => ({
  id: timeline.id,
  label: timeline.label ?? timeline.event ?? 'Updated',
  actor: timeline.actor ?? 'System',
  timestamp: timeline.timestamp ?? timeline.created_at ?? timeline.createdAt ?? new Date().toISOString(),
  type: (timeline.type ?? 'status_change') as TimelineEvent['type'],
})

const mapComment = (comment: any): TicketComment => ({
  id: comment.id,
  authorId: comment.author_id ?? comment.authorId,
  author: comment.author ?? comment.author_name ?? 'Agent',
  body: comment.body,
  createdAt: comment.created_at ?? comment.createdAt ?? new Date().toISOString(),
  isInternal: Boolean(comment.is_internal ?? comment.isInternal),
})

const mapTicket = (ticket: any): Ticket => ({
  id: ticket.id,
  ticketId: ticket.ticket_id ?? ticket.ticketId,
  title: ticket.title,
  description: ticket.description,
  category: ticket.category,
  priority: ticket.priority,
  status: ticket.status,
  reporterId: ticket.reporter_id ?? ticket.reporterId,
  assigneeId: ticket.assignee_id ?? ticket.assigneeId ?? null,
  attachments: (ticket.attachments ?? []).map((attachment: any) => ({
    name: attachment.name,
    url: attachment.url,
  })),
  tags: ticket.tags ?? [],
  createdAt: ticket.created_at ?? ticket.createdAt ?? new Date().toISOString(),
  updatedAt: ticket.updated_at ?? ticket.updatedAt ?? new Date().toISOString(),
  responses: (ticket.responses ?? []).map(mapComment),
  timeline: (ticket.timeline ?? []).map(mapTimelineEvent),
  slaDueAt: ticket.sla_due_at ?? ticket.slaDueAt,
})

const mapNotification = (notification: any): NotificationItem => ({
  id: notification.id,
  userId: notification.user_id ?? notification.userId,
  title: notification.title,
  message: notification.message,
  type: notification.type,
  resourceRef: notification.resource_ref ?? notification.resourceRef,
  isRead: Boolean(notification.is_read ?? notification.isRead),
  createdAt: notification.created_at ?? notification.createdAt ?? new Date().toISOString(),
})

const mapUser = (user: any): User => ({
  id: user.id,
  email: user.email,
  firstName: user.first_name ?? user.firstName,
  lastName: user.last_name ?? user.lastName,
  role: user.role,
  avatarUrl: user.avatar_url ?? user.avatarUrl ?? 'https://i.pravatar.cc/120',
  department: user.department ?? 'IT Services',
  location: user.location ?? 'Remote',
  active: user.status ? user.status === 'active' : Boolean(user.active ?? true),
})

const mapSummary = (summary: any): TicketSummaryMetrics => ({
  total: summary.total ?? 0,
  open: summary.open ?? summary.status_counts?.open ?? 0,
  inProgress: summary.in_progress ?? summary.status_counts?.in_progress ?? 0,
  resolved: summary.resolved ?? summary.status_counts?.resolved ?? 0,
  closed: summary.closed ?? summary.status_counts?.closed ?? 0,
  averageResponseHours: summary.average_response_hours ?? summary.averageResponseHours ?? 0,
  priorityBreakdown: {
    low: summary.priority_breakdown?.low ?? summary.priorityBreakdown?.low ?? 0,
    medium: summary.priority_breakdown?.medium ?? summary.priorityBreakdown?.medium ?? 0,
    high: summary.priority_breakdown?.high ?? summary.priorityBreakdown?.high ?? 0,
    urgent: summary.priority_breakdown?.urgent ?? summary.priorityBreakdown?.urgent ?? 0,
  },
})

const mapAgentPerformance = (agent: any): AgentPerformance => ({
  agentId: agent.agent_id ?? agent.agentId ?? agent.id ?? agent.email,
  name: agent.name ?? ((`${agent.first_name ?? ''} ${agent.last_name ?? ''}`.trim()) || 'Agent'),
  ticketsClosed: agent.tickets_closed ?? agent.ticketsClosed ?? 0,
  avgResponseHours: agent.avg_response_hours ?? agent.avgResponseHours ?? 0,
  satisfaction: agent.satisfaction ?? 0,
})

export const fetchTickets = async (): Promise<Ticket[]> => {
  try {
    const { data } = await apiClient.get('/api/tickets')
    return (data ?? []).map(mapTicket)
  } catch (error) {
    console.warn('Falling back to sample tickets', error)
    return sampleTickets
  }
}

export const fetchTicketById = async (ticketId: string): Promise<Ticket> => {
  try {
    const { data } = await apiClient.get(`/api/tickets/${ticketId}`)
    return mapTicket(data)
  } catch (error) {
    console.warn('Falling back to sample ticket', error)
    const fallback = sampleTickets.find((ticket) => ticket.ticketId === ticketId)
    if (!fallback) {
      throw error
    }
    return fallback
  }
}

export const fetchTicketSummary = async (): Promise<TicketSummaryMetrics> => {
  try {
    const { data } = await apiClient.get('/api/analytics/summary')
    return mapSummary(data)
  } catch (error) {
    console.warn('Falling back to sample summary', error)
    return sampleTicketSummary
  }
}

export const fetchTicketTrend = async (): Promise<TicketTrendPoint[]> => {
  try {
    const { data } = await apiClient.get('/api/analytics/trend')
    if (Array.isArray(data)) {
      return data
    }
  } catch (error) {
    console.warn('Falling back to sample trend', error)
  }
  return sampleTicketTrend
}

export const fetchAgentPerformance = async (): Promise<AgentPerformance[]> => {
  try {
    const { data } = await apiClient.get('/api/analytics/agents-performance')
    if (Array.isArray(data)) {
      return data.map(mapAgentPerformance)
    }
    if (Array.isArray(data?.top_agents)) {
      return data.top_agents.map(mapAgentPerformance)
    }
  } catch (error) {
    console.warn('Falling back to sample agent performance', error)
  }
  return sampleAgentPerformance
}

export const fetchNotifications = async (): Promise<NotificationItem[]> => {
  try {
    const { data } = await apiClient.get('/api/notifications')
    return (data ?? []).map(mapNotification)
  } catch (error) {
    console.warn('Falling back to sample notifications', error)
    return sampleNotifications
  }
}

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const { data } = await apiClient.get('/api/users')
    return (data ?? []).map(mapUser)
  } catch (error) {
    console.warn('Falling back to sample users', error)
    return sampleUsers
  }
}
