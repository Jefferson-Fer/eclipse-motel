'use server';

import { updateTag } from 'next/cache';
import { createUserProfileQuery } from '@/db/mutations';
import { getUserByEmailQuery } from '@/db/queries/no-cached-queries';
import { TypeProfile } from '@/generated/prisma/enums';
import { actionClientWithMeta } from '@/lib/safe-action';
import { createServerClient } from '@/lib/supabase/server';
import { getURL } from '@/lib/utils';
import { signUpSchema } from '@/validators';

export const signUpProfileAction = actionClientWithMeta
  .schema(signUpSchema)
  .metadata({
    name: 'signUp Profile Action',
  })
  .action(async ({ parsedInput: params }) => {
    const { name, email, lastName, password } = params;

    const hasEmail = await getUserByEmailQuery(email);

    if (hasEmail) {
      throw new Error('Usuário já cadastrado');
    }

    const redirectTo = `${getURL()}login`;
    const supabase = await createServerClient();

    const { data: dataUser, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: TypeProfile.USER,
        },
        emailRedirectTo: redirectTo,
      },
    });

    if (error || !dataUser.user?.id) {
      throw new Error('Erro ao criar usuário');
    }

    await createUserProfileQuery({
      name,
      lastName,
      userId: dataUser.user.id,
    });

    updateTag('profiles');

    return { redirectTo };
  });
