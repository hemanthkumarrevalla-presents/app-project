from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class SignupRequest(BaseModel):
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    role: str = "user"


class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class AuthenticatedUser(BaseModel):
    id: str
    email: EmailStr
    first_name: str
    last_name: str
    role: str
    avatar_url: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime


class AuthResponse(BaseModel):
    user: AuthenticatedUser
    tokens: TokenPair


class RefreshRequest(BaseModel):
    refresh_token: str
