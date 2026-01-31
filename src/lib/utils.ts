import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TypeProfile } from '@/generated/prisma/enums';
import { AresNavigation, ContaNavigation } from './config/navigation';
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

export const makeBreadcrumbByKeys = (keys: string[], type: 'ares' | 'conta') => {
  const path = keys
    .map((key) =>
      type === 'ares'
        ? AresNavigation.find((item) => item.key === key)
        : ContaNavigation.find((item) => item.key === key)
    )
    .filter(Boolean);

  return path.map((item) => ({
    label: item!.label,
    href: item!.href,
  }));
};

function escapeRegexLiteral(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hrefToRegex(hrefPattern: string) {
  // Example: "/conta/clientes/[id]" -> ^/conta/clientes/[^/]+$
  const parts = hrefPattern.split('/').filter(Boolean);
  const regexParts = parts.map((part) =>
    part.startsWith('[') && part.endsWith(']') ? '[^/]+' : escapeRegexLiteral(part)
  );
  return new RegExp(`^/${regexParts.join('/')}$`);
}

export const makeBreadcrumbKeysByPathname = (pathname: string, type: 'ares' | 'conta') => {
  const nav = type === 'ares' ? AresNavigation : ContaNavigation;

  // Build a map from href -> key for quick lookup.
  const items = nav.map((item) => ({
    key: item.key,
    href: item.href,
    regex: hrefToRegex(item.href),
  }));

  // Create progressive prefixes from pathname:
  // "/conta/clientes/123" -> ["/conta", "/conta/clientes", "/conta/clientes/123"]
  const cleanPath = pathname.split('?')[0]!.split('#')[0]!;
  const segments = cleanPath.split('/').filter(Boolean);
  const prefixes = segments.map((_, idx) => `/${segments.slice(0, idx + 1).join('/')}`);

  const keys: string[] = [];
  for (const prefix of prefixes) {
    const match = items.find((i) => i.regex.test(prefix));
    if (match) keys.push(match.key);
  }

  // Deduplicate while preserving order.
  return [...new Set(keys)];
};
