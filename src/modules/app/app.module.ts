import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DBConfig } from "src/configs/typeorm.config";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { OrderModule } from "../order/order.module";
import { ProductModule } from "../product/product.module";

@Module({
  imports : [
    ConfigModule.forRoot({
      envFilePath : [".env"] , 
      isGlobal: true
    }) , 
    TypeOrmModule.forRoot(DBConfig()),
    AuthModule,
    UserModule,
    ProductModule,
    OrderModule,
  ]
})
export class AppModule {}