# Help Desk Management System Architecture

## Overview
A full-stack web application for managing customer support and IT service tickets. The solution delivers role-based dashboards, ticket lifecycle management, collaboration, and analytics across a modern React frontend and a FastAPI backend backed by MongoDB.

## Technology Stack
- **Frontend:** React (Vite) + TypeScript, Tailwind CSS, React Router, React Query, Recharts
- **Backend:** FastAPI, Motor (async MongoDB driver), PyJWT / passlib for authentication
- **Database:** MongoDB (Atlas or self-hosted)
- **Tooling:** ESLint + Prettier, Vitest + React Testing Library, pytest

## High-Level Architecture
```
Frontend (React SPA)
  ├─ Auth pages (login/signup)
  ├─ Dashboard (analytics + quick stats)
  ├─ Tickets (list, filters, create, detail view with timeline)
  ├─ Admin (user/agent management, reports)
  ├─ Notifications (toast center + inbox panel)
  └─ Theme / layout shell (top nav, side navigation, responsive)

Backend (FastAPI)
  ├─ Auth routes (jwt token issuance, refresh)
  ├─ Ticket routes (CRUD, assign, change status, comments)
  ├─ User routes (create, list, role updates)
  ├─ Analytics routes (metrics, aggregates for dashboard)
  └─ Notification routes (list unread, mark read, send test)

MongoDB
  ├─ users collection
  ├─ tickets collection
  ├─ comments collection (ticket scoped)
  ├─ notifications collection
  └─ audit_logs collection (optional bonus timeline)
```

## Data Model Sketches
### User
```json
{
  "_id": ObjectId,
  "email": "agent@helpdesk.com",
  "password_hash": "...",
  "first_name": "Casey",
  "last_name": "Doe",
  "avatar_url": "https://...",
  "role": "admin" | "agent" | "user",
  "created_at": ISODate,
  "updated_at": ISODate,
  "status": "active" | "disabled"
}
```

### Ticket
```json
{
  "_id": ObjectId,
  "ticket_id": "HDS-1024",
  "title": "VPN not connecting",
  "description": "Unable to connect to VPN since morning...",
  "category": "Network",
  "priority": "low" | "medium" | "high" | "urgent",
  "status": "open" | "in_progress" | "resolved" | "closed",
  "reporter_id": ObjectId,
  "assignee_id": ObjectId | null,
  "attachments": [{ "name": "screenshot.png", "url": "https://..." }],
  "sla_due_at": ISODate,
  "tags": ["vpn", "remote"],
  "created_at": ISODate,
  "updated_at": ISODate
}
```

### Comment
```json
{
  "_id": ObjectId,
  "ticket_id": ObjectId,
  "author_id": ObjectId,
  "body": "We are investigating this issue.",
  "attachments": [],
  "is_internal": false,
  "created_at": ISODate
}
```

### Notification
```json
{
  "_id": ObjectId,
  "user_id": ObjectId,
  "type": "ticket_update" | "new_assignment" | "comment",
  "title": "Ticket HDS-1024 updated",
  "message": "Status changed to In Progress",
  "resource_ref": { "kind": "ticket", "id": ObjectId },
  "is_read": false,
  "created_at": ISODate
}
```

## API Surface
### Authentication
- `POST /api/auth/signup` (admin & self-serve)
- `POST /api/auth/login`
- `POST /api/auth/refresh`

### Users & Admin
- `GET /api/users` (admin)
- `POST /api/users` (admin create agent)
- `PATCH /api/users/{user_id}` (role/status updates)

### Tickets
- `GET /api/tickets` (query params: status, priority, category, assignee, date range, search)
- `GET /api/tickets/{ticket_id}`
- `POST /api/tickets`
- `PATCH /api/tickets/{ticket_id}` (status, assignment, metadata)
- `POST /api/tickets/{ticket_id}/comments`
- `GET /api/tickets/{ticket_id}/comments`
- `GET /api/tickets/{ticket_id}/timeline` (bonus activity log)

### Analytics & Reports
- `GET /api/analytics/summary` (total tickets, open vs closed, avg response time)
- `GET /api/analytics/priority-distribution`
- `GET /api/analytics/agents-performance`

### Notifications
- `GET /api/notifications`
- `POST /api/notifications/test` (dev utility)
- `PATCH /api/notifications/{id}/read`

## Frontend Structure
```
frontend/
  src/
    assets/
    components/
      charts/
      layout/
      tickets/
      forms/
      common/
    features/
      auth/
      dashboard/
      tickets/
      admin/
      notifications/
      settings/
    hooks/
    lib/
    routes/
    store/
    styles/
    App.tsx
    main.tsx
```

Key concepts:
- **Layout shell** with responsive sidebar, top nav, notification tray
- **React Query** for data fetching with backend integration
- **Context** for auth state and theme (light/dark) toggle
- **Reusable UI primitives** built with Tailwind and headless patterns
- **Charts** using Recharts components for summary metrics

## Backend Structure
```
backend/
  app/
    core/
      config.py
      security.py
      dependencies.py
    db/
      client.py
      seed.py
    models/
      user.py
      ticket.py
      comment.py
      notification.py
    schemas/
      auth.py
      user.py
      ticket.py
      comment.py
      analytics.py
      notification.py
    routes/
      auth.py
      users.py
      tickets.py
      analytics.py
      notifications.py
    services/
      auth_service.py
      ticket_service.py
      notification_service.py
    utils/
      id_generator.py
      pagination.py
    main.py
  tests/
    test_auth.py
    test_tickets.py
  requirements.txt
```

FastAPI app will use dependency-injected Motor client for MongoDB access, with a fallback in-memory repository for local development demos.

## Security & Auth Flow
1. Users sign up or are provisioned by admins.
2. Passwords stored hashed (bcrypt).
3. Login returns access + refresh JWT tokens.
4. Authenticated requests must include `Authorization: Bearer <token>`.
5. Role-based dependencies guard admin/agent routes.

## Responsiveness & Styling
- Mobile-first layout using Tailwind grid & flex utilities.
- Collapsible sidebar and icon-only nav for small screens.
- Animated transitions via Tailwind + Framer Motion (optional) for smoothness.
- Avatar badges, status pills, gradient accent backgrounds.

## Notifications Strategy
- In-app toast notifications triggered by React Query mutation success.
- Notification drawer fetching `/api/notifications`.
- Email notifications left as integration hook (documented for future work).

## Sample Data & Seeding
- Seed script populates users, tickets, comments, notifications for demo.
- Ticket IDs follow prefix `HDS-XXXX` using shortid generator.

## Deployment Considerations
- Dockerfiles for frontend and backend containers.
- Environment variables managed via `.env` files.
- Reverse proxy (NGINX) to serve frontend and proxy API.

## Next Steps
1. Scaffold Vite + Tailwind frontend and FastAPI backend.
2. Implement MongoDB client with environment-driven config and optional in-memory repo for demo.
3. Build authentication, ticket CRUD, analytics endpoints.
4. Implement frontend pages and components with polished styling and charts.
5. Connect frontend to backend, add sample data and dark mode toggle.
6. Add tests and documentation for local development.
