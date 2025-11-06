from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

from ..core.dependencies import get_auth_service
from ..schemas.auth import (
    AuthResponse,
    AuthenticatedUser,
    LoginRequest,
    RefreshRequest,
    SignupRequest,
    TokenPair,
)
from ..services.auth_service import AuthService

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login", response_model=AuthResponse)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(), auth_service: AuthService = Depends(get_auth_service)
) -> AuthResponse:
    user = auth_service.authenticate_user(form_data.username, form_data.password)
    tokens = auth_service.create_tokens(user)
    return AuthResponse(user=user, tokens=TokenPair(**tokens))


@router.post("/login/json", response_model=AuthResponse)
async def login_json(payload: LoginRequest, auth_service: AuthService = Depends(get_auth_service)) -> AuthResponse:
    user = auth_service.authenticate_user(payload.email, payload.password)
    tokens = auth_service.create_tokens(user)
    return AuthResponse(user=user, tokens=TokenPair(**tokens))


@router.post("/signup", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def signup(payload: SignupRequest, auth_service: AuthService = Depends(get_auth_service)) -> AuthResponse:
    existing = auth_service.repository.get_user_by_email(payload.email)
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
    user = auth_service.register_user(payload.dict())
    tokens = auth_service.create_tokens(user)
    return AuthResponse(user=user, tokens=TokenPair(**tokens))


@router.post("/refresh", response_model=TokenPair)
async def refresh_tokens(payload: RefreshRequest, auth_service: AuthService = Depends(get_auth_service)) -> TokenPair:
    tokens = auth_service.refresh_tokens(payload.refresh_token)
    return TokenPair(**tokens)
