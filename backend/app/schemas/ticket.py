from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


class Attachment(BaseModel):
    name: str
    url: str


class Comment(BaseModel):
    id: str
    author_id: str
    author_name: Optional[str]
    body: str
    created_at: datetime
    is_internal: bool = False


class CommentCreate(BaseModel):
    body: str
    is_internal: bool = False


class TimelineEvent(BaseModel):
    id: str
    event: str
    actor: str
    created_at: datetime


class TicketCreate(BaseModel):
    title: str
    description: str
    category: str
    priority: str
    assignee_id: Optional[str]
    tags: List[str] = Field(default_factory=list)
    attachments: List[Attachment] = Field(default_factory=list)


class TicketUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    category: Optional[str]
    priority: Optional[str]
    status: Optional[str]
    assignee_id: Optional[str]
    tags: Optional[List[str]]
    attachments: Optional[List[Attachment]]


class TicketResponse(BaseModel):
    id: str
    ticket_id: str
    title: str
    description: str
    category: str
    priority: str
    status: str
    reporter_id: str
    assignee_id: Optional[str]
    tags: List[str] = Field(default_factory=list)
    attachments: List[Attachment] = Field(default_factory=list)
    responses: List[Comment] = Field(default_factory=list)
    timeline: List[TimelineEvent] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime
    sla_due_at: Optional[datetime]
