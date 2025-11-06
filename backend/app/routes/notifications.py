from typing import List

from fastapi import APIRouter, Depends

from ..core.dependencies import get_current_user, get_current_user_optional
from ..schemas.notification import Notification
from ..services.notification_service import NotificationService

router = APIRouter(prefix="/api/notifications", tags=["notifications"])


def get_notification_service() -> NotificationService:
    return NotificationService()


@router.get("/", response_model=List[Notification])
async def list_notifications(
    service: NotificationService = Depends(get_notification_service), current_user=Depends(get_current_user_optional)
) -> List[Notification]:
    # Public access for demo mode - return all notifications if not authenticated
    user_id = current_user.id if current_user else None
    return service.list_notifications(user_id)


@router.patch("/{notification_id}/read", response_model=Notification)
async def mark_notification_read(
    notification_id: str,
    service: NotificationService = Depends(get_notification_service),
    current_user=Depends(get_current_user),
) -> Notification:
    _ = current_user
    return service.mark_read(notification_id)
