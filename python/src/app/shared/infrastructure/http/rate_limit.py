import time

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import JSONResponse, Response

ONE_MINUTE = 60
REQUESTS_PER_MINUTE = 120
PATHS_WITHOUT_LIMIT = ("/webhooks/",)


class RateLimiter:
    def __init__(self, limit: int, window_in_seconds: int) -> None:
        self.limit = limit
        self.window_in_seconds = window_in_seconds
        self.window_started_at = time.monotonic()
        self.requests_by_client: dict[str, int] = {}

    def allows(self, client: str) -> bool:
        self.start_new_window_if_expired()
        request_count = self.requests_by_client.get(client, 0) + 1
        self.requests_by_client[client] = request_count
        return request_count <= self.limit

    def start_new_window_if_expired(self) -> None:
        now = time.monotonic()
        if now - self.window_started_at >= self.window_in_seconds:
            self.window_started_at = now
            self.requests_by_client.clear()


class RateLimitMiddleware(BaseHTTPMiddleware):
    rate_limiter = RateLimiter(REQUESTS_PER_MINUTE, ONE_MINUTE)

    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        if request.url.path.startswith(PATHS_WITHOUT_LIMIT):
            return await call_next(request)

        client = request.client.host if request.client else "unknown"
        if not self.rate_limiter.allows(client):
            return JSONResponse({"statusCode": 429, "message": "Too many requests"}, status_code=429)

        return await call_next(request)
