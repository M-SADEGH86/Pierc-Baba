import { applyDecorators, UseGuards } from "@nestjs/common"
import { ApiCookieAuth } from "@nestjs/swagger"
import { AuthGuard } from "src/modules/auth/guards/auth.guard"
import { RoleGuard } from "src/modules/auth/guards/role.guard"

export const Authorization = () => {
  return applyDecorators(
    ApiCookieAuth(),
    UseGuards(AuthGuard , RoleGuard),
  )
}