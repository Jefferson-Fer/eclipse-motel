import type {
  CreateUserProfilePayload,
  UpdatePerfilProfilePayload,
  UpdateProfileBackupPayload,
} from '@/contracts/profile';
import { prisma } from '@/db/client';
import { TypeProfile } from '@/generated/prisma/enums';

export const createUserProfileQuery = async ({
  lastName,
  name,
  userId,
}: CreateUserProfilePayload) => {
  return prisma.profile.create({
    data: {
      lastName,
      name,
      type: TypeProfile.USER,
      userId,
    },
  });
};

export const updatePerfilProfileQuery = async ({
  lastName,
  name,
  id,
}: UpdatePerfilProfilePayload) => {
  return prisma.profile.update({
    where: { id },
    data: { lastName, name },
  });
};

export const updateProfileBackupQuery = async ({ id, lastBackup }: UpdateProfileBackupPayload) => {
  return prisma.profile.update({ where: { id }, data: { lastBackup } });
};
