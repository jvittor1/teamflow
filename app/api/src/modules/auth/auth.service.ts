import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthRegisterDto } from './dto/auth-register.dto.js';
import { AuthLoginDto } from './dto/auth-login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  async registerUser(data: AuthRegisterDto) {
    const { name, email, password } = data;

    // check if user already exists
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    // hash password
    const passwordHash = await this.hashPassword(password);

    // create user
    try {
      const user = await this.usersService.createUser({
        name,
        email,
        passwordHash,
      });

      // generate JWT token
      const token = await this.jwtService.signAsync({ sub: user.id });
      return { user, token };
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        error.code === '23505' &&
        'constraint' in error &&
        error.constraint === 'users_email_unique'
      ) {
        throw new ConflictException('User already exists');
      }
      throw error;
    }
  }

  async loginUser(data: AuthLoginDto) {
    const { email, password } = data;

    // find user by email
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // verify password
    const isPasswordValid = await this.verifyPassword(
      user.passwordHash,
      password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // generate JWT token
    const token = await this.jwtService.signAsync({ sub: user.id });

    const { passwordHash: _, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, token };
  }

  private async hashPassword(password: string): Promise<string> {
    return argon2.hash(password);
  }

  private async verifyPassword(
    hash: string,
    password: string,
  ): Promise<boolean> {
    return argon2.verify(hash, password);
  }
}
