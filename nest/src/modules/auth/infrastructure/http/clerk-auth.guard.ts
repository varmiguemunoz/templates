import { verifyToken } from '@clerk/backend'
import { type CanActivate, type ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { env } from '@/shared/infrastructure/config/env'
import { type AuthenticatedRequest, IS_PUBLIC_ROUTE } from '@/shared/infrastructure/http/auth.decorators'

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext) {
    if (this.isPublicRoute(context)) return true

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const token = readBearerToken(request)
    if (!token) throw new UnauthorizedException()

    request.userId = await this.verifyUserId(token)
    return true
  }

  private isPublicRoute(context: ExecutionContext) {
    return this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]) === true
  }

  private async verifyUserId(token: string) {
    try {
      const payload = await verifyToken(token, { secretKey: env.CLERK_SECRET_KEY, authorizedParties: [env.FRONTEND_URL] })
      return payload.sub
    } catch {
      throw new UnauthorizedException()
    }
  }
}

function readBearerToken(request: AuthenticatedRequest) {
  const header = request.headers.authorization ?? ''
  const [scheme, token] = header.split(' ')
  return scheme === 'Bearer' ? token : undefined
}
