from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from ..core.security import get_password_hash


def generate_seed_data() -> dict[str, Any]:
    now = datetime.utcnow()
    users = [
        {
            "id": "u-admin",
            "email": "admin@aerodesk.dev",
            "password_hash": get_password_hash("admin123"),
            "first_name": "Avery",
            "last_name": "Stone",
            "role": "admin",
            "avatar_url": "https://i.pravatar.cc/100?img=1",
            "status": "active",
            "created_at": now.isoformat(),
            "updated_at": now.isoformat(),
        },
        {
            "id": "u-agent-1",
            "email": "agent.lyra@aerodesk.dev",
            "password_hash": get_password_hash("agent123"),
            "first_name": "Lyra",
            "last_name": "Nguyen",
            "role": "agent",
            "avatar_url": "https://i.pravatar.cc/100?img=5",
            "status": "active",
            "created_at": now.isoformat(),
            "updated_at": now.isoformat(),
        },
        {
            "id": "u-agent-2",
            "email": "agent.milo@aerodesk.dev",
            "password_hash": get_password_hash("agent123"),
            "first_name": "Milo",
            "last_name": "Reed",
            "role": "agent",
            "avatar_url": "https://i.pravatar.cc/100?img=12",
            "status": "active",
            "created_at": now.isoformat(),
            "updated_at": now.isoformat(),
        },
        {
            "id": "u-user-1",
            "email": "jordan.client@aerodesk.dev",
            "password_hash": get_password_hash("user123"),
            "first_name": "Jordan",
            "last_name": "Cole",
            "role": "user",
            "avatar_url": "https://i.pravatar.cc/100?img=20",
            "status": "active",
            "created_at": now.isoformat(),
            "updated_at": now.isoformat(),
        },
    ]

    tickets = [
        {
            "id": "t-1001",
            "ticket_id": "HDS-1001",
            "title": "Email service outage",
            "description": "Cannot send or receive emails since 9 AM.",
            "category": "Infrastructure",
            "priority": "urgent",
            "status": "open",
            "reporter_id": "u-user-1",
            "assignee_id": "u-agent-1",
            "created_at": (now - timedelta(hours=3)).isoformat(),
            "updated_at": (now - timedelta(hours=2, minutes=30)).isoformat(),
            "sla_due_at": (now + timedelta(hours=5)).isoformat(),
            "tags": ["email", "critical"],
            "attachments": [
                {
                    "name": "error-screenshot.png",
                    "url": "https://via.placeholder.com/400x200?text=Error",
                }
            ],
            "responses": [
                {
                    "id": "c-1",
                    "author_id": "u-agent-1",
                    "author_name": "Lyra Nguyen",
                    "body": "Team is looking into the mail server outage.",
                    "created_at": (now - timedelta(hours=2, minutes=45)).isoformat(),
                    "is_internal": False,
                }
            ],
            "timeline": [
                {
                    "id": "a-1",
                    "event": "Ticket created",
                    "actor": "Jordan Cole",
                    "created_at": (now - timedelta(hours=3)).isoformat(),
                },
                {
                    "id": "a-2",
                    "event": "Assigned to Lyra Nguyen",
                    "actor": "Avery Stone",
                    "created_at": (now - timedelta(hours=2, minutes=50)).isoformat(),
                },
            ],
        },
        {
            "id": "t-1002",
            "ticket_id": "HDS-1002",
            "title": "VPN drops frequently",
            "description": "VPN disconnects every 10 minutes when working from home.",
            "category": "Networking",
            "priority": "high",
            "status": "in_progress",
            "reporter_id": "u-user-1",
            "assignee_id": "u-agent-2",
            "created_at": (now - timedelta(days=1, hours=2)).isoformat(),
            "updated_at": (now - timedelta(hours=6)).isoformat(),
            "sla_due_at": (now + timedelta(hours=12)).isoformat(),
            "tags": ["vpn", "remote"],
            "attachments": [],
            "responses": [
                {
                    "id": "c-2",
                    "author_id": "u-agent-2",
                    "author_name": "Milo Reed",
                    "body": "Gathering logs from VPN gateway.",
                    "created_at": (now - timedelta(hours=8)).isoformat(),
                    "is_internal": True,
                },
                {
                    "id": "c-3",
                    "author_id": "u-agent-2",
                    "author_name": "Milo Reed",
                    "body": "Please try the updated VPN client attached.",
                    "created_at": (now - timedelta(hours=6)).isoformat(),
                    "is_internal": False,
                },
            ],
            "timeline": [
                {
                    "id": "a-3",
                    "event": "Ticket created",
                    "actor": "Jordan Cole",
                    "created_at": (now - timedelta(days=1, hours=2)).isoformat(),
                },
                {
                    "id": "a-4",
                    "event": "Priority escalated to High",
                    "actor": "Avery Stone",
                    "created_at": (now - timedelta(days=1)).isoformat(),
                },
                {
                    "id": "a-5",
                    "event": "Status changed to In Progress",
                    "actor": "Milo Reed",
                    "created_at": (now - timedelta(hours=8)).isoformat(),
                },
            ],
        },
        {
            "id": "t-1003",
            "ticket_id": "HDS-1003",
            "title": "Laptop replacement request",
            "description": "Current laptop keyboard is malfunctioning.",
            "category": "Hardware",
            "priority": "medium",
            "status": "resolved",
            "reporter_id": "u-user-1",
            "assignee_id": "u-agent-1",
            "created_at": (now - timedelta(days=3)).isoformat(),
            "updated_at": (now - timedelta(days=1, hours=3)).isoformat(),
            "sla_due_at": (now - timedelta(hours=4)).isoformat(),
            "tags": ["hardware", "procurement"],
            "attachments": [],
            "responses": [
                {
                    "id": "c-4",
                    "author_id": "u-agent-1",
                    "author_name": "Lyra Nguyen",
                    "body": "Replacement approved and scheduled for delivery.",
                    "created_at": (now - timedelta(days=1, hours=4)).isoformat(),
                    "is_internal": False,
                }
            ],
            "timeline": [
                {
                    "id": "a-6",
                    "event": "Ticket created",
                    "actor": "Jordan Cole",
                    "created_at": (now - timedelta(days=3)).isoformat(),
                },
                {
                    "id": "a-7",
                    "event": "Status changed to Resolved",
                    "actor": "Lyra Nguyen",
                    "created_at": (now - timedelta(days=1, hours=3)).isoformat(),
                },
            ],
        },
    ]

    notifications = [
        {
            "id": "n-1",
            "user_id": "u-agent-1",
            "title": "Ticket HDS-1001 assigned",
            "message": "You have been assigned to Email service outage",
            "type": "new_assignment",
            "resource_ref": {"kind": "ticket", "id": "t-1001"},
            "is_read": False,
            "created_at": (now - timedelta(hours=2, minutes=50)).isoformat(),
        },
        {
            "id": "n-2",
            "user_id": "u-agent-1",
            "title": "Comment added",
            "message": "Jordan replied on ticket HDS-1003",
            "type": "comment",
            "resource_ref": {"kind": "ticket", "id": "t-1003"},
            "is_read": True,
            "created_at": (now - timedelta(days=1, hours=4)).isoformat(),
        },
        {
            "id": "n-3",
            "user_id": "u-user-1",
            "title": "Ticket update",
            "message": "Milo Reed commented on VPN drops frequently",
            "type": "ticket_update",
            "resource_ref": {"kind": "ticket", "id": "t-1002"},
            "is_read": False,
            "created_at": (now - timedelta(hours=6)).isoformat(),
        },
    ]

    return {
        "users": users,
        "tickets": tickets,
        "notifications": notifications,
    }
