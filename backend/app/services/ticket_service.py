from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import HTTPException, status

from ..db.client import get_repository
from ..schemas.ticket import TicketCreate, TicketResponse, TicketUpdate
from ..utils.id_generator import generate_id, generate_ticket_id


class TicketService:
    def __init__(self) -> None:
        self.repository = get_repository()

    def list_tickets(self, filters: Optional[Dict[str, str]] = None) -> List[TicketResponse]:
        items = self.repository.list_tickets(filters)
        return [TicketResponse(**item) for item in items]

    def get_ticket(self, ticket_id: str) -> TicketResponse:
        ticket = self.repository.get_ticket(ticket_id)
        if not ticket:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
        return TicketResponse(**ticket)

    def create_ticket(self, data: TicketCreate, reporter: Dict[str, Any]) -> TicketResponse:
        now = datetime.utcnow().isoformat()
        ticket_payload = data.model_dump()
        ticket_payload.update(
            {
                "ticket_id": generate_ticket_id(),
                "id": generate_id("ticket"),
                "reporter_id": reporter["id"],
                "status": "open",
                "created_at": now,
                "updated_at": now,
                "responses": [],
                "timeline": [
                    {
                        "id": generate_id("event"),
                        "event": "Ticket created",
                        "actor": f"{reporter.get('first_name', '')} {reporter.get('last_name', '')}".strip() or reporter["email"],
                        "created_at": now,
                    }
                ],
                "sla_due_at": None,
            }
        )
        created = self.repository.create_ticket(ticket_payload)
        return TicketResponse(**created)

    def update_ticket(self, ticket_id: str, data: TicketUpdate) -> TicketResponse:
        updates = data.model_dump(exclude_none=True)
        if not updates:
            return self.get_ticket(ticket_id)
        updates["updated_at"] = datetime.utcnow().isoformat()
        ticket = self.repository.update_ticket(ticket_id, updates)
        if not ticket:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
        return TicketResponse(**ticket)

    def add_comment(self, ticket_id: str, comment_data: Dict[str, Any]) -> TicketResponse:
        comment = {
            "id": generate_id("comment"),
            "author_id": comment_data["author_id"],
            "author_name": comment_data.get("author_name"),
            "body": comment_data["body"],
            "created_at": datetime.utcnow().isoformat(),
            "is_internal": comment_data.get("is_internal", False),
        }
        ticket = self.repository.add_ticket_comment(ticket_id, comment)
        if not ticket:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
        return TicketResponse(**ticket)

    def summary(self) -> Dict[str, Any]:
        stats = self.repository.get_ticket_stats()
        return stats
