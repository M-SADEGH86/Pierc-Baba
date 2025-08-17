import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { TokensService } from './tokens.service';

@Module({
  imports : [TypeOrmModule.forFeature([UserEntity]),JwtModule],
  controllers: [AuthController],
  providers: [AuthService,TokensService],
  exports : [TypeOrmModule , JwtModule , TokensService , AuthService]
})
export class AuthModule {}
