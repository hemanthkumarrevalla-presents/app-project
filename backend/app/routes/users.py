from typing import List

from fastapi import APIRouter, Depends, status

from ..core.dependencies import get_current_user, get_current_user_optional, require_roles
from ..schemas.user import UserCreate, UserResponse, UserUpdate
from ..services.user_service import UserService

router = APIRouter(prefix="/api/users", tags=["users"])


def get_user_service() -> UserService:
    return UserService()


@router.get("/", response_model=List[UserResponse])
async def list_users(
    service: UserService = Depends(get_user_service), current_user=Depends(get_current_user_optional)
) -> List[UserResponse]:
    # Public access allowed for demo mode (in production, use require_roles("admin"))
    return service.list_users()


@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    payload: UserCreate,
    service: UserService = Depends(get_user_service),
    current_user=Depends(require_roles("admin")),
) -> UserResponse:
    _ = current_user
    return service.create_user(payload)


@router.patch("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: str,
    payload: UserUpdate,
    service: UserService = Depends(get_user_service),
    current_user=Depends(require_roles("admin")),
) -> UserResponse:
    _ = current_user
    return service.update_user(user_id, payload)
