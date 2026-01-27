import type { Prisma, Profile, TypeProfile } from '@/generated/prisma/client';
import type { CreateProfileSchemaType } from '@/validators';
import type { FindGenericList } from './commons';

export type ProfileFields = keyof Profile;
export type FindProfilesList = FindGenericList<ProfileFields>;

type UserGenericType = {
  id: string;
  name: string;
  lastName: string;
  preferences: Prisma.JsonValue;
  email: string;
  image?: string;
};

export type ProfileAuth = UserGenericType & {
  role: TypeProfile;
  lastBackup: Date | null;
};

export type PreferencesType = {
  theme: 'light' | 'dark' | 'system';
};

export type CreateUserProfilePayload = Omit<
  CreateProfileSchemaType,
  'confirmPassword' | 'email' | 'password'
> & {
  userId: string;
};

export type ProfileWithUser = Profile;

export type UpdatePerfilProfilePayload = {
  id: string;
  name: string;
  lastName: string;
};

export type UpdateProfileBackupPayload = {
  id: string;
  lastBackup: Date;
};
