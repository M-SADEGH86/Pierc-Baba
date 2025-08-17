import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { RegisterDto } from './dto/register.dto';
import { Consumes } from 'src/common/enums/consumes';
import { Response } from 'express';
import { LoginDto } from './dto/login.dto';

@Controller('/auth')
@ApiTags("Auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @ApiConsumes(Consumes.Form, Consumes.Json)
  register(@Body() registerDto: RegisterDto , @Res() res:Response) {
    return this.authService.register(registerDto , res);
  }

  @Post("/login")
  @ApiConsumes(Consumes.Form,Consumes.Json)
  login (@Body() loginDto:LoginDto , @Res() res: Response) {
    return this.authService.login(loginDto , res)
  }

  @Post("/logout")
  logout (@Res() res:Response) {
    return this.authService.logout(res)
  }
}
