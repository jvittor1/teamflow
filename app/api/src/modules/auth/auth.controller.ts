import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  type LoginRequest,
  loginRequestSchema,
} from '@teamflow/contracts/auth';

import {
  type RegisterRequest,
  registerRequestSchema,
} from '@teamflow/contracts/register';

import { AuthService } from './auth.service.js';
import { ZodValidationPipe } from '../../pipes/zod-validation.pipe.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../../auth/types/authenticated-user.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body(new ZodValidationPipe(loginRequestSchema)) data: LoginRequest) {
    return this.authService.loginUser(data);
  }

  @Post('register')
  register(
    @Body(new ZodValidationPipe(registerRequestSchema)) data: RegisterRequest,
  ) {
    return this.authService.registerUser(data);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@CurrentUser() actor: AuthenticatedUser) {
    return this.authService.getMe(actor.id);
  }
}
