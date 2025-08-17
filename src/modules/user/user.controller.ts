import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/guards/auth.guard';
import { SkipAuth } from 'src/common/decorators/skip-auth.decorator';
import { CanAccess } from 'src/common/decorators/can-access.decorator';
import { Role } from './enums/role';
import { RoleGuard } from '../auth/guards/role.guard';

@Controller('user')
@ApiTags("User")
@UseGuards(AuthGuard,RoleGuard)
@ApiCookieAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get("/profile")
  @CanAccess(Role.Admin,Role.Owner)
  profile () {
    return {
      message : "this Message From User Profile"
    }
  }
}
