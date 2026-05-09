import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for Telegram Mini App
  app.enableCors({
    origin: [
      'http://localhost:3000', // Development
      'https://web.telegram.org', // Telegram Web
      /\.telegram\.org$/, // Telegram domains
      /\.t\.me$/, // Telegram links
    ],
    credentials: true,
  });

  // Global prefix for API routes
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3001);
  console.log(`🚀 StarUzb Backend running on: http://localhost:${process.env.PORT ?? 3001}/api`);
}
bootstrap();
