import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone } from "class-validator";
import { TrimString } from "src/common/decorators/trim-string.decorator";
import { AuthMessage } from "../enums/auth-message";

export class LoginDto {
  @ApiProperty()
  @TrimString()
  @IsMobilePhone("fa-IR", {}, { message: AuthMessage.InValidPhone })
  phone: string;
  @ApiProperty()
  @TrimString()
  password: string;
}
  