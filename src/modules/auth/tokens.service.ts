import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AccessTokenPayload } from './types/access-token-payload.type';
import { RefreshTokenPayload } from './types/refresh-token-payload.type';
import { AuthMessage } from './enums/auth-message';
import { Response } from 'express';
import { CookieKeys } from 'src/common/enums/cookie-keys';

@Injectable()
export class TokensService {
  constructor(private readonly jwtService: JwtService) {}
  genAccessToken(userId: string): string {
    return this.jwtService.sign(
      { userId },
      {
        secret: process.env.ACCESS_TOKEN_SECRET,
        expiresIn: '30d',
      },
    );
  }

  genRefreshToken(userId: string): string {
    return this.jwtService.sign(
      { userId },
      {
        secret: process.env.REFRESH_TOKEN_SECRET,
        expiresIn: '1y',
      },
    );
  }

  verifyAccessToken(token: string ): AccessTokenPayload | undefined {
    try {
      return this.jwtService.verify<AccessTokenPayload>(token, {
        secret: process.env.ACCESS_TOKEN_SECRET,
      });
    } catch (err) {
      return undefined;
    }
  }

  verifyRefreshToken(token: string): RefreshTokenPayload {
    try {
      return this.jwtService.verify(token, {
        secret: process.env.REFRESH_TOKEN_SECRET,
      });
    } catch (err) {
      throw new UnauthorizedException(AuthMessage.LoginRequired);
    }
  }

  setTokens(userId: string, res: Response):void {
    const accessToken = this.genAccessToken(userId);
    const refreshToken = this.genRefreshToken(userId);
    const oneMonth: number = 1000 * 60 * 60 * 24 * 30;
    res.cookie(CookieKeys.AccessToken, accessToken, {
      secure: true,
      httpOnly: true,
      signed: true,
      maxAge: oneMonth,
      sameSite: 'strict',
    });
    res.cookie(CookieKeys.RefreshToken, refreshToken, {
      secure: true,
      httpOnly: true,
      signed: true,
      maxAge: oneMonth * 12,
      sameSite: 'strict',
    });
  }

  setAccessToken (userId: string , res:Response) {
    const accessToken = this.genAccessToken(userId)
    res.cookie(CookieKeys.AccessToken, accessToken, {
      secure: true,
      httpOnly: true,
      signed: true,
      maxAge: 1000 * 60 * 60 * 24 * 30,
      sameSite: 'strict',
    });
  }
}
