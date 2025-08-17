import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { CAN_ACCESS_KEY } from 'src/common/decorators/can-access.decorator';
import { SKIP_AUTH_KEY } from 'src/common/decorators/skip-auth.decorator';
import { Role } from 'src/modules/user/enums/role';
import { AuthMessage } from '../enums/auth-message';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isSkipedAuth = this.reflector.getAllAndOverride<boolean>(SKIP_AUTH_KEY, [
      context.getHandler(),
    ]);
    if (isSkipedAuth) return true;
    // Get Request & User
    const req: Request = context.switchToHttp().getRequest<Request>();
    const { user } = req;
    // Validation Roles
    const requiredRole = this.reflector.getAllAndOverride<Role[]>(CAN_ACCESS_KEY, [
      context.getClass(),
      context.getHandler(),
    ]);
    // console.log(requiredRole)
    if (requiredRole?.length === 0 || !requiredRole) return true
    let isAccess = requiredRole.includes(user.role)
    // console.log(isAccess)
    if (isAccess) return true
    throw new ForbiddenException(AuthMessage.Forbidden)
  }
}
