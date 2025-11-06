from __future__ import annotations

from typing import Optional

from ..core.config import get_settings
from .repositories.in_memory import InMemoryRepository

_repository: Optional[InMemoryRepository] = None


def get_repository() -> InMemoryRepository:
    global _repository
    if _repository is None:
        settings = get_settings()
        _repository = InMemoryRepository(seed=settings.seed_demo_data)
    return _repository
