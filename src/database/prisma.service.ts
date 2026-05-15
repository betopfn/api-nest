import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // Colocamos o "as string" para o TypeScript ter certeza de que a variável existe
    const url = process.env.DATABASE_URL as string;
    const adapter = new PrismaBetterSqlite3({ url });
    
    // Passamos o adaptador obrigatório para o Prisma 7
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }
}