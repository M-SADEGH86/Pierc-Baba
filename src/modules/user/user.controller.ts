import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiTags } from '@nestjs/swagger';
import { Authorization } from 'src/common/decorators/authorization.decorator';


@Controller('user')
@ApiTags("User")
@Authorization()
export class UserController {
  constructor(private readonly userService: UserService) {}
  
  @Get("/user")
  profile () {
    return this.userService.profile()
  }
}
