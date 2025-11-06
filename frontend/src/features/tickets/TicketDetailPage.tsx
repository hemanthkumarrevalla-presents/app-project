import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { ClipboardCheck, MessageCircle, Paperclip, UserRound } from 'lucide-react'
import type { Ticket, TicketComment, TimelineEvent, User } from '../../types'
import { TicketStatusBadge } from '../../components/tickets/TicketStatusBadge'
import { TicketPriorityBadge } from '../../components/tickets/TicketPriorityBadge'
import { formatDate, formatDateTime } from '../../lib/utils'

interface TicketDetailPageProps {
  ticketsMap: Map<string, Ticket>
  users: User[]
}

const TimelineItem = ({ event }: { event: TimelineEvent }) => (
  <div className="relative flex items-start gap-4">
    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
      <ClipboardCheck className="h-4 w-4" />
    </span>
    <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.label}</p>
      <p className="text-xs text-slate-500">
        {event.actor} • {formatDateTime(event.timestamp)}
      </p>
    </div>
  </div>
)

const CommentItem = ({ comment }: { comment: TicketComment }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
          <MessageCircle className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{comment.author}</p>
          <p className="text-xs text-slate-500">{formatDateTime(comment.createdAt)}</p>
        </div>
      </div>
      {comment.isInternal && (
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-600 dark:bg-amber-500/10 dark:text-amber-200">
          Internal
        </span>
      )}
    </div>
    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{comment.body}</p>
  </div>
)

export const TicketDetailPage = ({ ticketsMap, users }: TicketDetailPageProps) => {
  const { ticketId } = useParams()

  const ticket = ticketId ? ticketsMap.get(ticketId) : undefined

  const reporter = useMemo(() => users.find((user) => user.id === ticket?.reporterId), [users, ticket])
  const assignee = useMemo(() => users.find((user) => user.id === ticket?.assigneeId), [users, ticket])

  if (!ticket) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-card dark:bg-slate-900">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          Ticket not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">The ticket you are looking for does not exist or was archived.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{ticket.ticketId}</p>
            <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">{ticket.title}</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{ticket.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TicketStatusBadge status={ticket.status} />
            <TicketPriorityBadge priority={ticket.priority} />
            {ticket.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-xs font-semibold uppercase text-slate-400">Reporter</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
                <UserRound className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {reporter ? `${reporter.firstName} ${reporter.lastName}` : 'Unknown'}
                </p>
                <p className="text-xs text-slate-500">{reporter?.department ?? 'General'}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-xs font-semibold uppercase text-slate-400">Assignee</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
                <UserRound className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {assignee ? `${assignee.firstName} ${assignee.lastName}` : 'Unassigned'}
                </p>
                <p className="text-xs text-slate-500">
                  {assignee ? assignee.department : 'Ticket awaits assignment'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-xs font-semibold uppercase text-slate-400">SLA target</p>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              Resolve by {ticket.slaDueAt ? formatDate(ticket.slaDueAt) : 'N/A'}
            </p>
            <p className="text-xs text-slate-500">Last updated {formatDateTime(ticket.updatedAt)}</p>
          </div>
        </div>

        {ticket.attachments.length > 0 && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-xs font-semibold uppercase text-slate-400">Attachments</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {ticket.attachments.map((attachment) => (
                <a
                  key={attachment.url}
                  href={attachment.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:border-primary-300 hover:text-primary-500 dark:border-slate-700"
                >
                  <Paperclip className="h-4 w-4" />
                  {attachment.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Timeline</h3>
          <p className="text-sm text-slate-500">Activity across the ticket lifecycle</p>
          <div className="mt-6 space-y-4">
            {ticket.timeline.map((event) => (
              <TimelineItem key={event.id} event={event} />
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-card dark:bg-slate-900">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Conversation</h3>
          <p className="text-sm text-slate-500">Latest collaboration between agents and requesters</p>
          <div className="mt-6 space-y-4">
            {ticket.responses.length > 0 ? (
              ticket.responses.map((comment) => <CommentItem key={comment.id} comment={comment} />)
            ) : (
              <p className="text-sm text-slate-500">No comments yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
