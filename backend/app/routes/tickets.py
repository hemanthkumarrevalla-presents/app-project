from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, Query, status

from ..core.dependencies import get_current_user, get_current_user_optional, require_roles
from ..schemas.ticket import CommentCreate, TicketCreate, TicketResponse, TicketUpdate
from ..services.ticket_service import TicketService

router = APIRouter(prefix="/api/tickets", tags=["tickets"])


def get_ticket_service() -> TicketService:
    return TicketService()


@router.get("/", response_model=List[TicketResponse])
async def list_tickets(
    status_filter: Optional[str] = Query(None, alias="status"),
    priority: Optional[str] = None,
    category: Optional[str] = None,
    assignee_id: Optional[str] = None,
    query: Optional[str] = None,
    service: TicketService = Depends(get_ticket_service),
    current_user=Depends(get_current_user_optional),
) -> List[TicketResponse]:
    filters: Dict[str, Any] = {
        "status": status_filter,
        "priority": priority,
        "category": category,
        "assignee_id": assignee_id,
        "query": query,
    }
    # Public access allowed for demo mode
    return service.list_tickets(filters)


@router.get("/summary", response_model=Dict[str, Any])
async def summary(
    service: TicketService = Depends(get_ticket_service), current_user=Depends(get_current_user_optional)
) -> Dict[str, Any]:
    # Public access allowed for demo mode
    return service.summary()


@router.get("/{ticket_id}", response_model=TicketResponse)
async def get_ticket(
    ticket_id: str, service: TicketService = Depends(get_ticket_service), current_user=Depends(get_current_user_optional)
) -> TicketResponse:
    # Public access allowed for demo mode
    return service.get_ticket(ticket_id)


@router.post("/", response_model=TicketResponse, status_code=status.HTTP_201_CREATED)
async def create_ticket(
    payload: TicketCreate,
    service: TicketService = Depends(get_ticket_service),
    current_user=Depends(get_current_user),
) -> TicketResponse:
    reporter_dict = current_user.dict()
    return service.create_ticket(payload, reporter_dict)


@router.patch("/{ticket_id}", response_model=TicketResponse)
async def update_ticket(
    ticket_id: str,
    payload: TicketUpdate,
    service: TicketService = Depends(get_ticket_service),
    current_user=Depends(require_roles("admin", "agent")),
) -> TicketResponse:
    _ = current_user
    return service.update_ticket(ticket_id, payload)


@router.post("/{ticket_id}/comments", response_model=TicketResponse, status_code=status.HTTP_201_CREATED)
async def post_comment(
    ticket_id: str,
    payload: CommentCreate,
    service: TicketService = Depends(get_ticket_service),
    current_user=Depends(get_current_user),
) -> TicketResponse:
    author = current_user.dict()
    comment_payload = {
        "author_id": author["id"],
        "author_name": f"{author.get('first_name', '')} {author.get('last_name', '')}".strip() or author["email"],
        "body": payload.body,
        "is_internal": payload.is_internal,
    }
    return service.add_comment(ticket_id, comment_payload)
