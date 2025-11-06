from __future__ import annotations

from copy import deepcopy
from datetime import datetime
from statistics import mean
from typing import Any, Dict, List, Optional

from ...core.security import verify_password
from ..seed import generate_seed_data


class InMemoryRepository:
    def __init__(self, seed: bool = True) -> None:
        self._data = {
            "users_by_id": {},
            "users_by_email": {},
            "tickets": {},
            "notifications": {},
        }
        if seed:
            seed_data = generate_seed_data()
            for user in seed_data["users"]:
                self._data["users_by_id"][user["id"]] = user
                self._data["users_by_email"][user["email"]] = user["id"]
            for ticket in seed_data["tickets"]:
                self._data["tickets"][ticket["ticket_id"]] = ticket
            for notification in seed_data["notifications"]:
                self._data["notifications"][notification["id"]] = notification

    # Users
    def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        user_id = self._data["users_by_email"].get(email)
        if not user_id:
            return None
        return deepcopy(self._data["users_by_id"][user_id])

    def get_user_by_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        user = self._data["users_by_id"].get(user_id)
        return deepcopy(user) if user else None

    def create_user(self, user: Dict[str, Any]) -> Dict[str, Any]:
        if user["email"] in self._data["users_by_email"]:
            raise ValueError("Email already exists")
        self._data["users_by_id"][user["id"]] = deepcopy(user)
        self._data["users_by_email"][user["email"]] = user["id"]
        return deepcopy(user)

    def update_user(self, user_id: str, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        stored = self._data["users_by_id"].get(user_id)
        if not stored:
            return None
        if "email" in updates and updates["email"] != stored["email"]:
            if updates["email"] in self._data["users_by_email"]:
                raise ValueError("Email already exists")
            del self._data["users_by_email"][stored["email"]]
            self._data["users_by_email"][updates["email"]] = user_id
        stored.update(updates)
        self._data["users_by_id"][user_id] = stored
        return deepcopy(stored)

    def list_users(self) -> List[Dict[str, Any]]:
        return [deepcopy(user) for user in self._data["users_by_id"].values()]

    # Tickets
    def list_tickets(self, filters: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        tickets = list(self._data["tickets"].values())
        if not filters:
            return [deepcopy(ticket) for ticket in tickets]
        filtered = []
        for ticket in tickets:
            matches = True
            for key, value in filters.items():
                if value in (None, ""):
                    continue
                if key == "query":
                    query = value.lower()
                    if query not in ticket["title"].lower() and query not in ticket["ticket_id"].lower():
                        matches = False
                        break
                elif key == "date_from":
                    if ticket["created_at"] < value:
                        matches = False
                        break
                elif key == "date_to":
                    if ticket["created_at"] > value:
                        matches = False
                        break
                elif ticket.get(key) != value:
                    matches = False
                    break
            if matches:
                filtered.append(deepcopy(ticket))
        return filtered

    def get_ticket(self, ticket_id: str) -> Optional[Dict[str, Any]]:
        ticket = self._data["tickets"].get(ticket_id)
        if ticket:
            return deepcopy(ticket)
        return None

    def create_ticket(self, ticket: Dict[str, Any]) -> Dict[str, Any]:
        self._data["tickets"][ticket["ticket_id"]] = deepcopy(ticket)
        return deepcopy(ticket)

    def update_ticket(self, ticket_id: str, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        stored = self._data["tickets"].get(ticket_id)
        if not stored:
            return None
        stored.update(updates)
        self._data["tickets"][ticket_id] = stored
        return deepcopy(stored)

    def add_ticket_comment(self, ticket_id: str, comment: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        stored = self._data["tickets"].get(ticket_id)
        if not stored:
            return None
        stored.setdefault("responses", []).append(comment)
        stored.setdefault("timeline", []).append(
            {
                "id": f"a-{comment['id']}",
                "event": "Comment added",
                "actor": comment.get("author_name", "Unknown"),
                "created_at": comment["created_at"],
            }
        )
        self._data["tickets"][ticket_id] = stored
        return deepcopy(stored)

    # Notifications
    def list_notifications(self, user_id: Optional[str] = None) -> List[Dict[str, Any]]:
        if user_id is None:
            # Return all notifications for demo mode
            return [deepcopy(n) for n in self._data["notifications"].values()]
        return [deepcopy(n) for n in self._data["notifications"].values() if n["user_id"] == user_id]

    def mark_notification_read(self, notification_id: str) -> Optional[Dict[str, Any]]:
        notification = self._data["notifications"].get(notification_id)
        if not notification:
            return None
        notification["is_read"] = True
        self._data["notifications"][notification_id] = notification
        return deepcopy(notification)

    # Auth helpers
    def authenticate_user(self, email: str, password: str) -> Optional[Dict[str, Any]]:
        user_id = self._data["users_by_email"].get(email)
        if not user_id:
            return None
        user = self._data["users_by_id"][user_id]
        if not verify_password(password, user["password_hash"]):
            return None
        return deepcopy(user)

    # Analytics helpers
    def get_ticket_stats(self) -> Dict[str, Any]:
        tickets = list(self._data["tickets"].values())
        total = len(tickets)
        status_counts: Dict[str, int] = {}
        priority_counts: Dict[str, int] = {}
        response_times: List[float] = []

        def parse_iso(value: Any) -> Optional[datetime]:
            if not value:
                return None
            if isinstance(value, datetime):
                return value
            try:
                return datetime.fromisoformat(value)
            except ValueError:
                return None

        for ticket in tickets:
            status_counts[ticket["status"]] = status_counts.get(ticket["status"], 0) + 1
            priority_counts[ticket["priority"]] = priority_counts.get(ticket["priority"], 0) + 1
            created = parse_iso(ticket.get("created_at"))
            updated = parse_iso(ticket.get("updated_at"))
            if created and updated and updated > created:
                duration_hours = (updated - created).total_seconds() / 3600
                response_times.append(max(0.05, duration_hours))

        avg_response = mean(response_times) if response_times else 0

        return {
            "total": total,
            "status_counts": status_counts,
            "priority_breakdown": priority_counts,
            "average_response_hours": round(avg_response, 2),
            "open": status_counts.get("open", 0),
            "in_progress": status_counts.get("in_progress", 0),
            "resolved": status_counts.get("resolved", 0),
            "closed": status_counts.get("closed", 0),
        }
