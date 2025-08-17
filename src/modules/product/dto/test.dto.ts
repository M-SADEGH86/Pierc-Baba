import { ApiProperty } from "@nestjs/swagger";

export class TestDto {
  @ApiProperty({format : "binary"})
  image: string
}