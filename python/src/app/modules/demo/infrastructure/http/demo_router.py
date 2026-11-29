from datetime import datetime

from fastapi import APIRouter

from app.modules.demo.application.run_demo_action import RunDemoAction
from app.shared.infrastructure.http.api_model import ApiModel
from app.shared.infrastructure.http.authentication import CurrentUserId


class DemoResultResponse(ApiModel):
    cost: int
    balance: int
    completed_at: datetime


def create_demo_router(run_demo_action: RunDemoAction) -> APIRouter:
    router = APIRouter(prefix="/demo")

    @router.post("/action")
    async def run(user_id: CurrentUserId) -> DemoResultResponse:
        result = await run_demo_action.execute(user_id)
        return DemoResultResponse(cost=result.cost, balance=result.balance, completed_at=result.completed_at)

    return router
