import { redirect } from 'next/navigation';

import { AppSidebar } from '@/components/sidebar/app-sidebar';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarProvider } from '@/components/ui/sidebar';
import { HeaderAccount } from '@/components/user/header-account';
import type { PreferencesType } from '@/contracts/profile';
import { getProfile, getUser } from '@/db/queries/cached-queries';

interface AresLayoutProps {
  children: React.ReactNode;
}

export default async function AresLayout({ children }: AresLayoutProps) {
  const user = await getUser();

  if (!user) {
    return redirect('/');
  }

  const profile = await getProfile();

  if (!profile) {
    return redirect('/');
  }

  const { theme } = (profile.preferences as PreferencesType) ?? {};

  return (
    <ThemeProvider attribute="class" defaultTheme={theme ?? 'system'} enableSystem>
      <SidebarProvider>
        <div className="flex h-screen w-full overflow-hidden">
          <AppSidebar type="ares" profile={profile} />
          <div className="flex w-full flex-col">
            <HeaderAccount pageType="ares" />

            <ScrollArea className="w-full">
              <div className="flex h-full max-w-(--breakpoint-xl) flex-col gap-4 p-4 lg:gap-2 xl:mx-auto">
                {children}
              </div>
            </ScrollArea>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
