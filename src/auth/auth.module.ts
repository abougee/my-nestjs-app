/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import {UserModule} from '../users/user.module';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { JwtAuthGuard } from './jwt-auth.guard';

const JwtSecret = 'thekeyoflife'; // TODO: Move to environment variables

@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: JwtSecret,
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [],
  providers: [AuthService, JwtStrategy, JwtAuthGuard],
  exports: [AuthService, JwtStrategy, JwtAuthGuard],
})
export class AuthModule {}
