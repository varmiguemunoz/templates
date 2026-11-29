from stripe import StripeClient

from app.shared.infrastructure.config import settings

stripe_client = StripeClient(settings.stripe_secret_key)
