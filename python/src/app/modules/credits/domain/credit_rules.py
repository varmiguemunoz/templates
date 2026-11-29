from app.shared.domain.domain_error import DomainError


def assert_positive_credits(amount: int) -> None:
    if amount <= 0:
        raise DomainError("INVALID", "Credit amount must be a positive integer", {"amount": amount})


def insufficient_credits_error(required: int, balance: int) -> DomainError:
    return DomainError("INSUFFICIENT_CREDITS", "Not enough credits", {"required": required, "balance": balance})
