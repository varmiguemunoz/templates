from app.modules.payments.domain.billing_account_repository import BillingAccountRepository
from app.modules.payments.domain.payment_gateway import PaymentGateway
from app.shared.domain.domain_error import DomainError


class CreatePortal:
    def __init__(self, accounts: BillingAccountRepository, gateway: PaymentGateway) -> None:
        self.accounts = accounts
        self.gateway = gateway

    async def execute(self, user_id: str, return_url: str) -> str:
        account = await self.accounts.find_by_user_id(user_id)
        if account is None or account.customer_id is None:
            raise DomainError("NOT_FOUND", "No billing account yet")

        return await self.gateway.create_portal(account.customer_id, return_url)
