"use client";

import { useState, useEffect } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

const R2D2Icon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    className={className}
    fill="currentColor"
  >
    <path d="M75,35.89,50,25,25,35.89V75H75Z" fill="#004C97" />
    <path d="M50,25,25,35.89,12.5,30,50,15,87.5,30,75,35.89Z" fill="#C0C0C0" />
    <path d="M50,42.5a7.5,7.5,0,1,0-7.5-7.5A7.5,7.5,0,0,0,50,42.5Z" fill="#E20000" />
    <rect x="47.5" y="45" width="5" height="10" fill="#000" />
    <rect x="35" y="55" width="30" height="5" fill="#C0C0C0" />
    <rect x="40" y="65" width="20" height="5" fill="#004C97" />
  </svg>
);

export function ColorSchemeSwitcher() {
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null);

  useEffect(() => {
    // On mount, read the class from the HTML element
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
    return null; // Don't render until theme is determined on client
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full h-10 w-10 text-primary hover:bg-primary/10"
          >
            <R2D2Icon className="h-6 w-6" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Toggle between Light and Dark mode</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
