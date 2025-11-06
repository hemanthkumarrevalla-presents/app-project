import { useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { DashboardPage } from './features/dashboard/DashboardPage.tsx'
import { TicketsPage } from './features/tickets/TicketsPage.tsx'
import { TicketDetailPage } from './features/tickets/TicketDetailPage.tsx'
import { NewTicketPage } from './features/tickets/NewTicketPage.tsx'
import { AdminPage } from './features/admin/AdminPage.tsx'
import { NotificationsPanel } from './features/notifications/NotificationsPanel.tsx'
import { Layout } from './components/layout/Layout.tsx'
import { useAgentPerformance, useNotifications, useTicketSummary, useTicketTrend, useTickets, useUsers } from './hooks/api-hooks'
import {
  notifications as sampleNotifications,
  ticketSummary as sampleTicketSummary,
  ticketTrend as sampleTicketTrend,
  tickets as sampleTickets,
  users as sampleUsers,
} from './lib/sample-data'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  const themeClass = darkMode ? 'dark' : ''

  const { data: ticketsData = sampleTickets } = useTickets()
  const { data: summaryData = sampleTicketSummary } = useTicketSummary()
  const { data: trendData = sampleTicketTrend } = useTicketTrend()
  const { data: agentsData } = useAgentPerformance()
  const { data: notificationsData = sampleNotifications } = useNotifications()
  const { data: usersData = sampleUsers } = useUsers()

  const ticketMap = useMemo(
    () => new Map((ticketsData ?? sampleTickets).map((ticket) => [ticket.ticketId, ticket])),
    [ticketsData],
  )

  return (
    <div className={themeClass}>
      <div className="bg-slate-100 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-slate-100 transition-colors">
        <Layout
          users={usersData}
          notifications={notificationsData}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        >
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  summary={summaryData}
                  trend={trendData}
                  agents={agentsData ?? []}
                  tickets={ticketsData.slice(0, 5)}
                  notifications={notificationsData}
                />
              }
            />
            <Route path="/tickets" element={<TicketsPage tickets={ticketsData} users={usersData} />} />
            <Route path="/tickets/new" element={<NewTicketPage users={usersData} />} />
            <Route
              path="/tickets/:ticketId"
              element={<TicketDetailPage ticketsMap={ticketMap} users={usersData} />}
            />
            <Route path="/admin" element={<AdminPage users={usersData} agents={agentsData ?? []} />} />
            <Route path="/notifications" element={<NotificationsPanel notifications={notificationsData} />} />
          </Routes>
        </Layout>
      </div>
    </div>
  )
}

export default App
