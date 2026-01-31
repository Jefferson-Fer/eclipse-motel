'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { useMemo } from 'react';
import type { TypeProfile } from '@/generated/prisma/enums';
import type { SidebarLink } from '@/lib/config/sidebars';
import { cn } from '@/lib/utils';
import { Icons } from '../icons';

interface SidebarNavLinksProps {
  links: SidebarLink[];
  baseUrl: string;
  userType: TypeProfile;
}

export function SidebarNavLinks({ links, baseUrl, userType }: SidebarNavLinksProps) {
  const segment = useSelectedLayoutSegment();

  const IconLink = (icon: keyof typeof Icons) => {
    const Icon = Icons[icon];
    return <Icon className="size-4" />;
  };

  const sidebarLinksWithActived = useMemo(() => {
    return links
      .filter((link) => !link.hideTo?.includes(userType))
      .map((link) => ({
        ...link,
        actived: (link && link.url?.includes(String(segment))) || (link.url === '/' && !segment),
      }));
  }, [links, segment, userType]);

  return sidebarLinksWithActived.map(({ url, icon, title, actived }) => (
    <Link
      key={title}
      href={`${baseUrl}${url}`}
      className={cn(
        'flex h-8 items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground group-[.isOpen]:justify-center',
        {
          'bg-primary text-primary-foreground': actived,
        }
      )}
    >
      {IconLink(icon)}
      <span className="block group-[.isOpen]:hidden">{title}</span>
    </Link>
  ));
}
