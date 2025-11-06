from datetime import datetime
from typing import List

from fastapi import HTTPException, status

from ..db.client import get_repository
from ..schemas.user import UserCreate, UserResponse, UserUpdate
from ..utils.id_generator import generate_id
from ..core.security import get_password_hash


class UserService:
    def __init__(self) -> None:
        self.repository = get_repository()

    def list_users(self) -> List[UserResponse]:
        users = self.repository.list_users()
        return [UserResponse(**user) for user in users]

    def create_user(self, payload: UserCreate) -> UserResponse:
        user_id = generate_id("user")
        user_dict = payload.model_dump()
        user_dict.update(
            {
                "id": user_id,
                "password_hash": get_password_hash(payload.password),
                "created_at": datetime.utcnow().isoformat(),
                "updated_at": datetime.utcnow().isoformat(),
            }
        )
        user_dict.pop("password", None)
        try:
            created = self.repository.create_user(user_dict)
        except ValueError as exc:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
        return UserResponse(**created)

    def update_user(self, user_id: str, payload: UserUpdate) -> UserResponse:
        updates = {k: v for k, v in payload.model_dump(exclude_none=True).items() if v is not None}
        if not updates:
            user = self.repository.get_user_by_id(user_id)
            if not user:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
            return UserResponse(**user)
        updates["updated_at"] = datetime.utcnow().isoformat()
        try:
            user = self.repository.update_user(user_id, updates)
        except ValueError as exc:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
        return UserResponse(**user)
