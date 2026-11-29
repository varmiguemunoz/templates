import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common'
import type { Response } from 'express'
import { DomainError, type DomainErrorCode } from '@/shared/domain/domain-error'

const HTTP_STATUS_BY_ERROR_CODE: Record<DomainErrorCode, HttpStatus> = {
  NOT_FOUND: HttpStatus.NOT_FOUND,
  INVALID: HttpStatus.BAD_REQUEST,
  CONFLICT: HttpStatus.CONFLICT,
  INSUFFICIENT_CREDITS: HttpStatus.PAYMENT_REQUIRED,
}

@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(error: DomainError, host: ArgumentsHost) {
    const status = HTTP_STATUS_BY_ERROR_CODE[error.code]
    const response = host.switchToHttp().getResponse<Response>()

    response.status(status).json({
      statusCode: status,
      code: error.code,
      message: error.message,
      ...error.details,
    })
  }
}
