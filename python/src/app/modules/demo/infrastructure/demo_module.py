from dataclasses import dataclass

from fastapi import APIRouter

from app.modules.credits.application.consume_credits import ConsumeCredits
from app.modules.demo.application.run_demo_action import RunDemoAction
from app.modules.demo.infrastructure.credits.credits_module_spender import CreditsModuleSpender
from app.modules.demo.infrastructure.http.demo_router import create_demo_router


@dataclass(frozen=True)
class DemoModule:
    routers: list[APIRouter]


def create_demo_module(consume_credits: ConsumeCredits) -> DemoModule:
    run_demo_action = RunDemoAction(CreditsModuleSpender(consume_credits))
    return DemoModule(routers=[create_demo_router(run_demo_action)])
