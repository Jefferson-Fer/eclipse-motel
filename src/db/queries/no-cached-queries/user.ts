import { prisma } from '@/db/client';

export const getUserByEmailQuery = (email: string) => {
  return prisma.authUser.findFirst({
    where: {
      email,
    },
  });
};
