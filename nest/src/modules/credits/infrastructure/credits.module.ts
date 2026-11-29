import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ConsumeCredits } from '@/modules/credits/application/consume-credits'
import { EnsureCreditAccount } from '@/modules/credits/application/ensure-credit-account'
import { GetBalance } from '@/modules/credits/application/get-balance'
import { GrantCredits } from '@/modules/credits/application/grant-credits'
import { ListTransactions } from '@/modules/credits/application/list-transactions'
import { CREDIT_ACCOUNT_REPOSITORY, type CreditAccountRepository } from '@/modules/credits/domain/credit-account.repository'
import { CREDIT_LEDGER, type CreditLedger } from '@/modules/credits/domain/credit-ledger'
import { env } from '@/shared/infrastructure/config/env'
import { CreditsController } from './http/credits.controller'
import { CREDIT_ACCOUNT_MODEL, CREDIT_TRANSACTION_MODEL, CreditAccountSchema, CreditTransactionSchema } from './persistence/credit.schemas'
import { MongoCreditAccountRepository } from './persistence/mongo-credit-account.repository'
import { MongoCreditLedger } from './persistence/mongo-credit-ledger'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CREDIT_ACCOUNT_MODEL, schema: CreditAccountSchema },
      { name: CREDIT_TRANSACTION_MODEL, schema: CreditTransactionSchema },
    ]),
  ],
  controllers: [CreditsController],
  providers: [
    { provide: CREDIT_ACCOUNT_REPOSITORY, useClass: MongoCreditAccountRepository },
    { provide: CREDIT_LEDGER, useClass: MongoCreditLedger },
    {
      provide: EnsureCreditAccount,
      inject: [CREDIT_ACCOUNT_REPOSITORY, CREDIT_LEDGER],
      useFactory: (accounts: CreditAccountRepository, ledger: CreditLedger) => new EnsureCreditAccount(accounts, ledger, env.FREE_CREDITS),
    },
    {
      provide: GetBalance,
      inject: [EnsureCreditAccount],
      useFactory: (ensureCreditAccount: EnsureCreditAccount) => new GetBalance(ensureCreditAccount),
    },
    {
      provide: ListTransactions,
      inject: [CREDIT_LEDGER],
      useFactory: (ledger: CreditLedger) => new ListTransactions(ledger),
    },
    {
      provide: GrantCredits,
      inject: [EnsureCreditAccount, CREDIT_ACCOUNT_REPOSITORY, CREDIT_LEDGER],
      useFactory: (ensureCreditAccount: EnsureCreditAccount, accounts: CreditAccountRepository, ledger: CreditLedger) =>
        new GrantCredits(ensureCreditAccount, accounts, ledger),
    },
    {
      provide: ConsumeCredits,
      inject: [EnsureCreditAccount, CREDIT_ACCOUNT_REPOSITORY, CREDIT_LEDGER],
      useFactory: (ensureCreditAccount: EnsureCreditAccount, accounts: CreditAccountRepository, ledger: CreditLedger) =>
        new ConsumeCredits(ensureCreditAccount, accounts, ledger),
    },
  ],
  exports: [GrantCredits, ConsumeCredits],
})
export class CreditsModule {}
