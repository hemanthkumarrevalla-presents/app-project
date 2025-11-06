import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchAgentPerformance,
  fetchNotifications,
  fetchTicketById,
  fetchTicketSummary,
  fetchTicketTrend,
  fetchTickets,
  fetchUsers,
} from '../lib/api'
import type { Ticket } from '../types'
import apiClient from '../lib/api-client'

export const queryKeys = {
  tickets: ['tickets'] as const,
  ticket: (ticketId: string) => ['tickets', ticketId] as const,
  summary: ['analytics', 'summary'] as const,
  trend: ['analytics', 'trend'] as const,
  agents: ['analytics', 'agents'] as const,
  notifications: ['notifications'] as const,
  users: ['users'] as const,
}

export const useTickets = () =>
  useQuery({
    queryKey: queryKeys.tickets,
    queryFn: fetchTickets,
  })

export const useTicket = (ticketId: string | undefined, initialData?: Ticket) =>
  useQuery({
    queryKey: ticketId ? queryKeys.ticket(ticketId) : queryKeys.ticket('unknown'),
    queryFn: () => fetchTicketById(ticketId ?? ''),
    enabled: Boolean(ticketId),
    initialData,
  })

export const useTicketSummary = () =>
  useQuery({
    queryKey: queryKeys.summary,
    queryFn: fetchTicketSummary,
  })

export const useTicketTrend = () =>
  useQuery({
    queryKey: queryKeys.trend,
    queryFn: fetchTicketTrend,
  })

export const useAgentPerformance = () =>
  useQuery({
    queryKey: queryKeys.agents,
    queryFn: fetchAgentPerformance,
  })

export const useNotifications = () =>
  useQuery({
    queryKey: queryKeys.notifications,
    queryFn: fetchNotifications,
  })

export const useUsers = () =>
  useQuery({
    queryKey: queryKeys.users,
    queryFn: fetchUsers,
  })

// Mutations
interface CreateTicketPayload {
  title: string
  description: string
  category: string
  priority: string
  assignee_id?: string | null
  tags?: string[]
  attachments?: Array<{ name: string; url: string }>
}

export const useCreateTicket = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: CreateTicketPayload) => {
      const response = await apiClient.post('/api/tickets/', payload)
      return response.data
    },
    onSuccess: () => {
      // Invalidate tickets query to refetch the list
      queryClient.invalidateQueries({ queryKey: queryKeys.tickets })
      queryClient.invalidateQueries({ queryKey: queryKeys.summary })
    },
  })
}
