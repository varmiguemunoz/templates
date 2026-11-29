import { Module, StandardSchemaValidationPipe } from '@nestjs/common'
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core'
import { MongooseModule } from '@nestjs/mongoose'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { AuthModule } from '@/modules/auth/infrastructure/auth.module'
import { CreditsModule } from '@/modules/credits/infrastructure/credits.module'
import { DemoModule } from '@/modules/demo/infrastructure/demo.module'
import { PaymentsModule } from '@/modules/payments/infrastructure/payments.module'
import { env } from '@/shared/infrastructure/config/env'
import { DomainErrorFilter } from '@/shared/infrastructure/http/domain-error.filter'

const ONE_MINUTE = 60_000
const REQUESTS_PER_MINUTE = 120

@Module({
  imports: [
    MongooseModule.forRoot(env.MONGODB_URI),
    ThrottlerModule.forRoot([{ ttl: ONE_MINUTE, limit: REQUESTS_PER_MINUTE }]),
    AuthModule,
    CreditsModule,
    PaymentsModule,
    DemoModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_PIPE, useValue: new StandardSchemaValidationPipe() },
    { provide: APP_FILTER, useClass: DomainErrorFilter },
  ],
})
export class AppModule {}
