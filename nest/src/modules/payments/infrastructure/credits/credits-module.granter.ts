import { Injectable } from '@nestjs/common'
import { GrantCredits } from '@/modules/credits/application/grant-credits'
import type { CreditGrant, CreditGranter } from '@/modules/payments/domain/credit-granter'

@Injectable()
export class CreditsModuleGranter implements CreditGranter {
  constructor(private readonly grantCredits: GrantCredits) {}

  grant(grant: CreditGrant) {
    return this.grantCredits.execute(grant)
  }
}
