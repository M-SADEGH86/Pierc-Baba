import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { Repository } from 'typeorm';
import { REQUEST } from '@nestjs/core';
import { RegisterDto } from './dto/register.dto';
import { Response } from 'express';
import { genSaltSync, hashSync, compareSync } from 'bcrypt';
import { AuthMessage } from './enums/auth-message';
import { Role } from '../user/enums/role';
import { LoginDto } from './dto/login.dto';
import { TokensService } from './tokens.service';
import { CookieKeys } from 'src/common/enums/cookie-keys';

@Injectable({ scope: Scope.REQUEST })
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @Inject(REQUEST)
    private readonly request: Request,
    private readonly tokensService: TokensService,
  ) {}

  async register(registerDto: RegisterDto, res: Response) {
    // Destructure the registerDto
    const { name, password, phone } = registerDto;
    // Check if user already exists
    let user = await this.userRepository.findOneBy({ phone });
    if (user) throw new ConflictException(AuthMessage.PhoneAlreadyExists);
    // Get User Count And Set User Role
    const userCount = await this.userRepository.count({});
    const role = userCount === 0 ? Role.Owner : Role.User;
    let hashedPass: string | undefined = undefined;
    if (password) {
      const salt = genSaltSync(12);
      hashedPass = hashSync(password, salt);
    }
    // Create User
    user = this.userRepository.create({
      role,
      name,
      phone,
      password: hashedPass,
    });
    await this.userRepository.save(user);
    // Send Response
    this.tokensService.setTokens(user.id, res);
    return res.status(201).json({
      message: AuthMessage.RegisteredSuccessfully,
    });
  }

  async login(loginDto: LoginDto, res: Response) {
    const { password, phone } = loginDto;
    let user = await this.userRepository.findOneBy({ phone });
    if (!user) throw new NotFoundException(AuthMessage.UserNotFound);
    if (!compareSync(password, user.password)) {
      throw new UnauthorizedException(AuthMessage.InCorrectPass);
    }
    // Set Tokens
    this.tokensService.setTokens(user.id, res);
    return res.json({
      message: AuthMessage.LoginSuccessfully,
    });
  }


  logout (res:Response) {
    res.cookie(CookieKeys.AccessToken, "" , {maxAge : Date.now()})
    res.cookie(CookieKeys.RefreshToken , "" , {maxAge : Date.now()})
    return {
      message : AuthMessage.LogoutSuccessfully
    }
  }
}
