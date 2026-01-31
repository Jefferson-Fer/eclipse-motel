import { redirect } from 'next/navigation';
import { AppSidebar } from '@/components/sidebar/app-sidebar';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarProvider } from '@/components/ui/sidebar';
import { HeaderAccount } from '@/components/user/header-account';
import type { PreferencesType } from '@/contracts/profile';
import { getProfile } from '@/db/queries/cached-queries';

interface ContaLayoutProps {
  children: React.ReactNode;
}

export default async function ContaLayout({ children }: ContaLayoutProps) {
  const profile = await getProfile();

  if (!profile) {
    return redirect('/login');
  }

  const { theme } = (profile.preferences as PreferencesType) ?? {};

  return (
    <ThemeProvider attribute="class" defaultTheme={theme ?? 'system'} enableSystem>
      <SidebarProvider>
        <div className="flex h-screen w-full overflow-hidden">
          <AppSidebar type="user" profile={profile} />
          <aside className="flex w-full flex-col">
            <HeaderAccount pageType="conta" />

            <ScrollArea className="w-full">
              <div className="flex h-full max-w-(--breakpoint-xl) flex-col gap-4 p-4 lg:gap-2 xl:mx-auto">
                {children}
              </div>
            </ScrollArea>
          </aside>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
