from datetime import datetime
from typing import Dict, Optional

from fastapi import HTTPException, status

from ..core.security import create_token, decode_token, get_password_hash
from ..db.client import get_repository
from ..schemas.auth import AuthenticatedUser
from ..utils.id_generator import generate_id


class AuthService:
    def __init__(self) -> None:
        self.repository = get_repository()

    def authenticate_user(self, email: str, password: str) -> AuthenticatedUser:
        user = self.repository.authenticate_user(email, password)
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
        return AuthenticatedUser(**user)

    def authenticate_token(self, token: str) -> Optional[AuthenticatedUser]:
        payload = decode_token(token)
        user_id = payload.get("sub")
        if not user_id:
            return None
        user = self.repository.get_user_by_id(user_id)
        return AuthenticatedUser(**user) if user else None

    def create_tokens(self, user: AuthenticatedUser) -> Dict[str, str]:
        access = create_token(user.id)
        refresh = create_token(user.id, token_type="refresh")
        return {"access_token": access, "refresh_token": refresh}

    def refresh_tokens(self, refresh_token: str) -> Dict[str, str]:
        payload = decode_token(refresh_token, token_type="refresh")
        user_id = payload.get("sub")
        if not user_id:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
        user = self.repository.get_user_by_id(user_id)
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
        auth_user = AuthenticatedUser(**user)
        return self.create_tokens(auth_user)

    def register_user(self, payload: dict) -> AuthenticatedUser:
        user_id = payload.get("id") or generate_id("user")
        now = datetime.utcnow().isoformat()
        user = {
            "id": user_id,
            "email": payload["email"],
            "password_hash": get_password_hash(payload["password"]),
            "first_name": payload.get("first_name", ""),
            "last_name": payload.get("last_name", ""),
            "role": payload.get("role", "user"),
            "avatar_url": payload.get("avatar_url"),
            "status": payload.get("status", "active"),
            "created_at": now,
            "updated_at": now,
        }
        created = self.repository.create_user(user)
        return AuthenticatedUser(**created)
