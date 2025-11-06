import random
import string


def generate_ticket_id(prefix: str = "HDS", length: int = 4) -> str:
    digits = "".join(random.choices(string.digits, k=length))
    return f"{prefix}-{digits}"


def generate_id(prefix: str) -> str:
    suffix = "".join(random.choices(string.ascii_lowercase + string.digits, k=8))
    return f"{prefix}-{suffix}"
