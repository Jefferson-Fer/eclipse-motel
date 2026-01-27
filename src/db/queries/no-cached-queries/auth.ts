import { prisma } from '@/db/client';

export const getUserQuery = (userId: string) => {
  return prisma.authUser.findFirstOrThrow({
    where: {
      id: userId,
    },
  });
};
