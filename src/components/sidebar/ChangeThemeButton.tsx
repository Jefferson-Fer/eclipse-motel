'use client';

import { useTheme } from 'next-themes';
import { useCallback, useEffect } from 'react';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

export function ChangeThemeButton() {
  const { theme, setTheme } = useTheme();

  const handleChangeTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 'm') {
        event.preventDefault();
        handleChangeTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleChangeTheme]);

  return (
    <DropdownMenuItem onClick={handleChangeTheme} className="flex cursor-pointer items-center">
      {theme === 'light' ? (
        <Button variant="ghost" size="icon" className="h-auto gap-2 p-0">
          <Icons.moon className="size-4" />
          Tema escuro
        </Button>
      ) : (
        <Button variant="ghost" size="icon" className="h-auto gap-2 p-0">
          <Icons.sun className="size-4" />
          Tema claro
        </Button>
      )}
      <div className="ml-auto text-gray-500 text-sm">⌘+M</div>
    </DropdownMenuItem>
  );
}
