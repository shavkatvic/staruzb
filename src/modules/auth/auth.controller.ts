import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { AuthService, TelegramUser } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('telegram')
  async telegramAuth(@Body() body: { user: TelegramUser; hash: string }) {
    try {
      const user = await this.authService.validateTelegramUser(body.user);
      return this.authService.login(user);
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Post('refresh')
  async refreshToken(@Request() req) {
    const user = await this.authService.validateUser(req.user.id);
    return this.authService.login(user);
  }
}