import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PrismaService } from "./prisma/prisma.service.js";

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("health/database")
  async checkDatabase() {
    const result = await this.prisma.$queryRaw<
      { connected: number }[]
    >`SELECT 1 AS connected`;

    return {
      status: "ok",
      database: "connected",
      result: result[0]?.connected,
    };
  }
}
