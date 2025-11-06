from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class Notification(BaseModel):
    id: str
    user_id: str
    title: str
    message: str
    type: str
    resource_ref: Optional[dict]
    is_read: bool
    created_at: datetime
