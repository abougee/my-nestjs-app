/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';

export interface User {
  userId: number;
  username: string;
  password: string;
  name: string;
};

export type UserRequestDTO = Omit<User, 'userId' | 'name'>;
export type UserSessionDTO = Omit<User, 'password'>;
export type UserResponseDTO = {
  access_token: string;
  usersession: UserSessionDTO;
}

@Injectable()
export class UserService {
  private readonly users: User[] = [
    {
      userId: 1,
      username: 'johndoe',
      password: '$2b$10$YourHashedPasswordHere', // "password123"
      name: 'John Doe',
    },
    {
      userId: 2,
      username: 'janesmith',
      password: '$2b$10$YourHashedPasswordHere', // "password456"
      name: 'Jane Smith',
    }
  ];

  async findUserByName(username: string): Promise<User | undefined> {
    try {
      const user = this.users.find((user) => user.username === username);
      return user;
    } catch (error) {
      console.error('Error finding user:', error);
      return Promise.reject(error);
    }
  }
}
