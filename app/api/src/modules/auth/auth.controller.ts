import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import type { AuthLoginDto } from './dto/auth-login.dto.js';
import type { AuthRegisterDto } from './dto/auth-register.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() data: AuthLoginDto) {
    return this.authService.loginUser(data);
  }

  @Post('register')
  register(@Body() data: AuthRegisterDto) {
    return this.authService.registerUser(data);
  }
}
