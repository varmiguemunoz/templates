import { Controller, HttpCode, Post } from '@nestjs/common'
import { RunDemoAction } from '@/modules/demo/application/run-demo-action'
import { CurrentUserId } from '@/shared/infrastructure/http/auth.decorators'

@Controller('demo')
export class DemoController {
  constructor(private readonly runDemoAction: RunDemoAction) {}

  @Post('action')
  @HttpCode(200)
  run(@CurrentUserId() userId: string) {
    return this.runDemoAction.execute(userId)
  }
}
