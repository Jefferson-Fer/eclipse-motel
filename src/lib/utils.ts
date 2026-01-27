import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TypeProfile } from '@/generated/prisma/enums';
import { env } from './env';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const validatePathByRole = (pathname: string, role: TypeProfile) => {
  const atAres = pathname.startsWith('/ares');
  const atConta = pathname.startsWith('/conta');

  const signInAccountPath = '/login';

  const validationPath = {
    [TypeProfile.ADMIN]: {
      isValidPath: atAres,
      signInPath: signInAccountPath,
      dashboardPath: '/ares',
    },
    [TypeProfile.USER]: {
      isValidPath: atConta,
      signInPath: signInAccountPath,
      dashboardPath: '/conta',
    },
  };

  return validationPath[role];
};

export const getURL = () => {
  let url = env.NEXT_PUBLIC_APP_URL;
  // Make sure to include `https://` when not localhost.
  url = url.startsWith('http') ? url : `https://${url}`;
  // Make sure to include a trailing `/`.
  url = url.endsWith('/') ? url : `${url}/`;
  return url;
};

export function toTitleCase(str: string) {
  return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
}

export const logger = (message: string, params?: unknown) => {
  console.log(message, params);
};
