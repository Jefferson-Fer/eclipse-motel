import type { FindProfilesList, ProfileAuth } from '@/contracts/profile';
import { prisma } from '@/db/client';
import type { AuthUser } from '@/generated/prisma/client';

export const getProfileQuery = async (user: AuthUser): Promise<ProfileAuth | null> => {
  const profile = await prisma.profile.findFirst({
    select: {
      id: true,
      name: true,
      type: true,
      status: true,
      phone: true,
      lastName: true,
      lastBackup: true,
    },
    where: {
      userId: user.id,
    },
  });

  if (!profile) {
    return null;
  }

  const userMetadata = user.raw_user_meta_data as {
    avatar_url?: string;
  };

  return {
    id: profile.id,
    name: profile.name,
    lastName: profile.lastName,
    email: user.email!,
    image: userMetadata.avatar_url,
    role: profile.type,
    preferences: {},
    lastBackup: profile.lastBackup,
  };
};

export const getProfileListQuery = async ({
  limit,
  offset,
  column = 'createdAt',
  fromDay,
  order = 'desc',
  search,
  toDay,
}: FindProfilesList) => {
  const dayFilter =
    fromDay && toDay
      ? {
          gte: fromDay,
          lte: toDay,
        }
      : undefined;

  const orderFilter =
    column && order
      ? {
          [column]: order,
        }
      : undefined;

  const profiles = await prisma.profile.findMany({
    where: {
      name: search ? { contains: search } : undefined,
      createdAt: dayFilter,
    },
    orderBy: orderFilter,
    take: limit,
    skip: offset,
  });

  const count = await prisma.profile.count({
    where: {
      name: search ? { contains: search } : undefined,
      createdAt: dayFilter,
    },
    orderBy: orderFilter,
  });

  return { profiles, count };
};
