/*
https://docs.nestjs.com/modules
*/

import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtService } from '@nestjs/jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { UserSessionDTO } from '../users/user.service';

const JwtSecret = 'thekeyoflife'; // TODO: Move to environment variables

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

  constructor(private jwtService: JwtService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: JwtSecret,
    });
  }

  async validate(payload: UserSessionDTO): Promise<UserSessionDTO> {
    // Passport has already verified the JWT signature at this point
    // The payload is already decoded and valid
    return payload;
  }

  // Sign a UserSessionDTO with the JwtService and secret
  jwtsign(user: UserSessionDTO): string {
    return this.jwtService.sign(user, {
      secret: JwtSecret,
    });
  }

}

