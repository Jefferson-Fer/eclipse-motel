'use server';

import { unstable_cache } from 'next/cache';
import { createServerClient } from '@/lib/supabase/server';

import * as Queries from './no-cached-queries';

const THREE_MINUTES = 180;
const FIVE_MINUTES = 300;

export const getUser = async () => {
  const supabase = await createServerClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    return null;
  }

  return unstable_cache(
    async () => {
      return Queries.getUserQuery(data.user.id);
    },
    ['user', data.user.id],
    {
      tags: [`user_${data.user.id}`],
      revalidate: THREE_MINUTES,
    }
  )();
};

export const getUserById = async (id: string) => {
  if (!id) {
    return null;
  }

  return unstable_cache(
    async () => {
      return Queries.getUserQuery(id);
    },
    ['userId', id],
    {
      tags: [`userId_${id}`],
      revalidate: THREE_MINUTES,
    }
  )();
};

export const getProfile = async () => {
  const user = await getUser();

  if (!user) {
    return null;
  }

  return unstable_cache(
    async () => {
      return Queries.getProfileQuery(user);
    },
    ['profile', user.id],
    {
      tags: [`profile_${user.id}`],
      revalidate: THREE_MINUTES,
    }
  )();
};
