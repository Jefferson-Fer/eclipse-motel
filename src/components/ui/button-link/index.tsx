'use client';

import Link, { type LinkProps } from 'next/link';
import { forwardRef, type HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

import { type ButtonVariantType, buttonVariants } from '../button/styles';

type ButtonLinkProps = HTMLAttributes<HTMLAnchorElement> &
  ButtonVariantType &
  LinkProps & {
    isExternal?: boolean;
  };

const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant, size, w, radii, isExternal, ...props }, ref) => {
    return (
      <Link
        target={isExternal ? '_blank' : undefined}
        className={cn(buttonVariants({ variant, size, w, radii, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

ButtonLink.displayName = 'ButtonLink';

export { ButtonLink };
