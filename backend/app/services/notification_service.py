from typing import List, Optional

from fastapi import HTTPException, status

from ..db.client import get_repository
from ..schemas.notification import Notification


class NotificationService:
    def __init__(self) -> None:
        self.repository = get_repository()

    def list_notifications(self, user_id: Optional[str] = None) -> List[Notification]:
        notifications = self.repository.list_notifications(user_id)
        return [Notification(**note) for note in notifications]

    def mark_read(self, notification_id: str) -> Notification:
        notification = self.repository.mark_notification_read(notification_id)
        if not notification:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found")
        return Notification(**notification)
