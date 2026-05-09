import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserStatus, Language } from '../../entities/user.entity';

export interface TelegramUser {
  id: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  language_code?: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async validateTelegramUser(telegramUser: TelegramUser): Promise<User> {
    const telegramId = telegramUser.id.toString();

    let user = await this.userRepository.findOne({
      where: { telegramId },
    });

    if (!user) {
      // Create new user
      user = this.userRepository.create({
        telegramId,
        username: telegramUser.username,
        firstName: telegramUser.first_name,
        lastName: telegramUser.last_name,
        language:
          telegramUser.language_code === 'ru'
            ? Language.RU
            : telegramUser.language_code === 'en'
            ? Language.EN
            : Language.UZ,
        status: UserStatus.ACTIVE,
        starBalance: 0,
        totalSpent: 0,
        referralCount: 0,
        isPremium: false,
        settings: {},
      });

      // Generate unique referral code
      user.referralCode = this.generateReferralCode();

      await this.userRepository.save(user);
    }

    return user;
  }

  async login(user: User) {
    const payload = {
      sub: user.id,
      telegramId: user.telegramId,
      username: user.username,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        telegramId: user.telegramId,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        language: user.language,
        starBalance: user.starBalance,
        isPremium: user.isPremium,
        premiumExpiresAt: user.premiumExpiresAt,
      },
    };
  }

  async validateUser(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id: userId, status: UserStatus.ACTIVE },
    });

    if (!user) {
      throw new UnauthorizedException('User not found or inactive');
    }

    return user;
  }

  private generateReferralCode(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }
}