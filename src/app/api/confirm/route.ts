import type { EmailOtpType } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';

import { createServerClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;
  const next = searchParams.get('next') ?? '/';
  const redirectTo = request.nextUrl.clone();
  redirectTo.pathname = next;

  if (token_hash && type) {
    const supabase = await createServerClient();

    const {
      error,
      data: { user },
    } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    });

    if (user && type === 'recovery') {
      // add user id cookies
      //clear search params
      redirectTo.searchParams.delete('token_hash');
      redirectTo.searchParams.delete('type');
      redirectTo.searchParams.delete('next');
      const cookiesHeader = await cookies();
      cookiesHeader.set('tmp_user_id', user.id);
    }

    if (!error) {
      // redirect user to specified redirect URL or root of app
      return NextResponse.redirect(redirectTo);
    }
  }

  // return the user to an error page with some instructions
  redirectTo.pathname = '/auth/auth-code-error';
  return NextResponse.redirect(redirectTo);
}
