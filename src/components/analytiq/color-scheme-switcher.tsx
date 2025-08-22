
"use client";

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function ColorSchemeSwitcher() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme = storedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    setTheme(initialTheme);
  }, []);
  
  useEffect(() => {
    if (mounted) {
      if (theme === 'light') {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      }
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  if (!mounted) {
    return  <Button variant="ghost" className="w-full justify-start">
      <Sun className="mr-2 h-4 w-4" />
      <span>Light Mode</span>
    </Button>;
  }

  return (
    <Button variant="ghost" className="w-full justify-start" onClick={toggleTheme}>
      {theme === 'light' ? <Moon className="mr-2 h-4 w-4" /> : <Sun className="mr-2 h-4 w-4" />}
      <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
