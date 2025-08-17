import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { TokensService } from '../tokens.service';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/modules/user/entities/user.entity';
import { Repository } from 'typeorm';
import { Request, Response } from 'express';
import { CookieKeys } from 'src/common/enums/cookie-keys';
import { Reflector } from '@nestjs/core';
import { AuthMessage } from '../enums/auth-message';
import { SKIP_AUTH_KEY } from 'src/common/decorators/skip-auth.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly tokensService: TokensService,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly reflector:Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check Skiped Authorization
    const isSkipedAuth:boolean = this.reflector.getAllAndOverride<boolean>(SKIP_AUTH_KEY , [context.getHandler()])
    if (isSkipedAuth) return true
    // Get Res & Req
    const http = context.switchToHttp();
    const res: Response = http.getResponse<Response>();
    const req: Request = http.getRequest<Request>();
    // Validation
    let user = await this.validationAccessToken(req);
    if (!user) {
      user = await this.validationRefreshToken(req);
      if (!user) throw new UnauthorizedException(AuthMessage.LoginRequired);
      this.tokensService.setAccessToken(user.id, res);
    }
    req.user = user;
    return true;
  }


  private async validationAccessToken(req:Request): Promise<UserEntity | undefined> {
    const accessToken = req.signedCookies[CookieKeys.AccessToken];
    let userId = this.tokensService.verifyAccessToken(accessToken)?.userId;
    if (!userId) return;
    let user = await this.userRepository.findOneBy({ id: userId });
    if (!user) return;
    return user;
  }

  private async validationRefreshToken(req:Request): Promise<UserEntity | undefined> {
    const refreshToken = req.signedCookies[CookieKeys.RefreshToken];
    let userId = this.tokensService.verifyRefreshToken(refreshToken)?.userId;
    if (!userId) return;
    let user = await this.userRepository.findOneBy({ id: userId });
    if (!user) return;
    return user;
  }
}
