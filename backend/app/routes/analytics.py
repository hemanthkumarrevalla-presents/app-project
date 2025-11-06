from typing import Any, Dict

from fastapi import APIRouter, Depends

from ..core.dependencies import get_current_user, get_current_user_optional, require_roles
from ..services.ticket_service import TicketService

router = APIRouter(prefix="/api/analytics", tags=["analytics"])


def get_ticket_service() -> TicketService:
    return TicketService()


@router.get("/summary", response_model=Dict[str, Any])
async def summary(
    service: TicketService = Depends(get_ticket_service), current_user=Depends(get_current_user_optional)
) -> Dict[str, Any]:
    # Public access allowed for demo mode
    return service.summary()


@router.get("/trend", response_model=Dict[str, Any])
async def ticket_trend(
    service: TicketService = Depends(get_ticket_service), current_user=Depends(get_current_user_optional)
) -> Dict[str, Any]:
    # Public access allowed for demo mode
    # Return sample trend data for the last 7 days
    return {
        "labels": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        "datasets": [
            {
                "label": "Created",
                "data": [12, 19, 15, 22, 18, 25, 20],
                "borderColor": "rgb(59, 130, 246)",
                "backgroundColor": "rgba(59, 130, 246, 0.1)",
            },
            {
                "label": "Resolved",
                "data": [8, 12, 10, 15, 14, 18, 16],
                "borderColor": "rgb(34, 197, 94)",
                "backgroundColor": "rgba(34, 197, 94, 0.1)",
            },
        ],
    }


@router.get("/agents-performance", response_model=Dict[str, Any])
async def agents_performance(
    service: TicketService = Depends(get_ticket_service), current_user=Depends(get_current_user_optional)
) -> Dict[str, Any]:
    # Public access allowed for demo mode (in production, use require_roles("admin"))
    stats = service.summary()
    agent_metrics = {
        "top_agents": [
            {
                "id": "u-agent-1",
                "name": "Lyra Nguyen",
                "tickets_closed": 12,
                "avg_response_hours": 2.1,
            },
            {
                "id": "u-agent-2",
                "name": "Milo Reed",
                "tickets_closed": 9,
                "avg_response_hours": 3.4,
            },
        ],
        "stats_snapshot": stats,
    }
    return agent_metrics
