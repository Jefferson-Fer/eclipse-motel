import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
// export const prisma = new PrismaClient({ adapter });

const prismaClientSingleton = () => {
  if (process.env.NODE_ENV !== 'production') {
    return new PrismaClient({
      adapter,
      log: ['query', 'warn', 'error'],
      errorFormat: 'pretty',
    });
  }
  return new PrismaClient({
    adapter,
  });
};

const g = global as typeof global & {
  prismaGlobal?: ReturnType<typeof prismaClientSingleton>;
};

const prisma = g.prismaGlobal ?? prismaClientSingleton();

export { prisma };

if (process.env.NODE_ENV !== 'production') {
  (globalThis as typeof globalThis & { prismaGlobal?: typeof prisma }).prismaGlobal = prisma;
}
