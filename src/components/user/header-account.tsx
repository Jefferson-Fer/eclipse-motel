'use client';

import { usePathname } from 'next/navigation';
import BreadcrumbHeader from '@/components/ui/breadcrumb-header';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { makeBreadcrumbByKeys, makeBreadcrumbKeysByPathname } from '@/lib/utils';

interface HeaderAccountProps {
  pageType: 'ares' | 'conta';
}

export function HeaderAccount({ pageType }: HeaderAccountProps) {
  const pathname = usePathname() ?? '/';
  const breadcrumbLinks = makeBreadcrumbKeysByPathname(pathname, pageType);
  const links = makeBreadcrumbByKeys(breadcrumbLinks ?? [], pageType);

  return (
    <header className="flex h-14 items-center gap-2 border-b bg-sidebar px-4 lg:h-[60px] lg:px-6">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-6" />
      <div className="flex flex-1 items-center">
        {breadcrumbLinks.length > 0 && <BreadcrumbHeader links={links} />}
      </div>
    </header>
  );
}
