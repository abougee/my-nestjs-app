/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtStrategy } from './jwt.strategy';
import { UserRequestDTO, UserResponseDTO, UserSessionDTO, User, UserService } from '../users/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  constructor(private jwtStrategy: JwtStrategy, private userService: UserService) { }

  async validateUser(incominguser: UserRequestDTO): Promise<User | null> {
    const founduser = await this.userService.findUserByName(incominguser.username);
    if (founduser && (await bcrypt.compare(incominguser.password, founduser.password))) {
      return founduser;
    }
    return null;
  }

  async login(returninguser: UserSessionDTO): Promise<UserResponseDTO> {
    return {
      access_token: this.jwtStrategy.jwtsign(returninguser),
      usersession: returninguser,
    };
  }

}
