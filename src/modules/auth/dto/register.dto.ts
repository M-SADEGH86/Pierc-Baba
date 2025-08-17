import { ApiProperty } from '@nestjs/swagger';
import { IsMobilePhone, IsOptional, MaxLength, MinLength } from 'class-validator';
import { TrimString } from 'src/common/decorators/trim-string.decorator';
import { AuthMessage } from '../enums/auth-message';

export class RegisterDto {
  @ApiProperty()
  @TrimString()
  @MinLength(3, { message: AuthMessage.NameMinLength })
  @MaxLength(25, { message: AuthMessage.NameMaxLength })
  name: string;
  @ApiProperty()
  @TrimString()
  @IsMobilePhone("fa-IR", {} , {message : AuthMessage.InValidPhone})
  phone: string;
  @ApiProperty()
  @TrimString()
  @MinLength(6, { message: AuthMessage.PasswordMinLength })
  @IsOptional()
  password: string;
}
