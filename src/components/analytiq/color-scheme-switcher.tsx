"use client";

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';

export function ColorSchemeSwitcher() {
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null);
  const { state } = useSidebar();

  useEffect(() => {
    const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    setTheme(currentTheme);
  }, []);

  useEffect(() => {
    if (theme) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  if (theme === null) {
    return null;
  }

  return (
    <Button variant="ghost" className="w-full justify-start" onClick={toggleTheme}>
      {theme === 'light' ? <Moon className="mr-2 h-4 w-4" /> : <Sun className="mr-2 h-4 w-4" />}
      <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
