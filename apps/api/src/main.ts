import 'reflect-metadata';
import { Controller, Get, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NAVIGATION, ZAP_FLOWS_MVP_MODULES } from '@zapflows/domain';

@Controller('health')
class HealthController {
  @Get()
  health() {
    return { ok: true, product: 'Zap Flows', mode: 'private-personal' };
  }
}

@Controller('blueprint')
class BlueprintController {
  @Get('mvp')
  mvp() {
    return { modules: ZAP_FLOWS_MVP_MODULES, excluded: ['billing', 'subscription_plans', 'agency_mode', 'white_label', 'scraping'] };
  }

  @Get('navigation')
  navigation() {
    return { items: NAVIGATION };
  }
}

@Module({ controllers: [HealthController, BlueprintController] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(Number(process.env.PORT ?? 3333));
}

bootstrap();
