import { SetMetadata } from "@nestjs/common"
import { Role } from "src/modules/user/enums/role"

export const CAN_ACCESS_KEY = "CAN_ACCESS_KEY"

export const CanAccess = (...role:Role[]) => SetMetadata(CAN_ACCESS_KEY, role)