'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { useMemo } from 'react';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import type { TypeProfile } from '@/generated/prisma/enums';
import type { NewSidebarLink } from '@/lib/config/sidebars';
import { Icons } from '../icons';

interface NavMainProps {
  links: NewSidebarLink[];
  baseUrl: string;
  userType: TypeProfile;
}

export function NavMain({ links, baseUrl, userType }: NavMainProps) {
  const segment = useSelectedLayoutSegment();

  const IconLink = (icon: keyof typeof Icons, inheritColor = false) => {
    const Icon = Icons[icon];
    return <Icon className={inheritColor ? 'size-4 text-current' : 'size-4'} />;
  };

  const sidebarLinksWithActived = useMemo(() => {
    return links
      .filter((link) => !link.hideTo?.includes(userType))
      .map((link) => ({
        ...link,
        items: link.items?.filter((item) => !item.hideTo?.includes(userType)),
        actived:
          link.isActive || link?.url?.includes(String(segment)) || (link.url === '/' && !segment),
      }));
  }, [links, segment, userType]);

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Geral</SidebarGroupLabel>
      <SidebarMenu>
        {sidebarLinksWithActived.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton asChild>
                  {item.items ? (
                    <div className="flex items-center gap-2">
                      {item.icon && IconLink(item.icon)}
                      <span>{item.title}</span>
                      <Icons.chevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </div>
                  ) : (
                    <Link key={item.title} href={`${baseUrl}${item.url}`}>
                      {IconLink(item.icon as keyof typeof Icons)}
                      <span className="block group-[.isOpen]:hidden">{item.title}</span>
                    </Link>
                  )}
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton asChild>
                        <Link key={subItem.title} href={`${baseUrl}${subItem.url}`}>
                          {IconLink(subItem.icon, true)}
                          <span className="block group-[.isOpen]:hidden">{subItem.title}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
