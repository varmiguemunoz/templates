import { Module } from '@nestjs/common'
import { CreditsModule } from '@/modules/credits/infrastructure/credits.module'
import { RunDemoAction } from '@/modules/demo/application/run-demo-action'
import { CREDIT_SPENDER, type CreditSpender } from '@/modules/demo/domain/credit-spender'
import { CreditsModuleSpender } from './credits/credits-module.spender'
import { DemoController } from './http/demo.controller'

@Module({
  imports: [CreditsModule],
  controllers: [DemoController],
  providers: [
    { provide: CREDIT_SPENDER, useClass: CreditsModuleSpender },
    {
      provide: RunDemoAction,
      inject: [CREDIT_SPENDER],
      useFactory: (credits: CreditSpender) => new RunDemoAction(credits),
    },
  ],
})
export class DemoModule {}
