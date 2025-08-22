
"use client";

import React from 'react';
import { Stethoscope, Briefcase } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { Theme } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface ThemeSwitcherProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  className?: string;
}

export function ThemeSwitcher({ theme, setTheme, className }: ThemeSwitcherProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-2 w-full group-data-[collapsible=icon]:grid-cols-1', className)}>
      <Button
        variant={theme === 'house' ? 'default' : 'outline'}
        onClick={() => setTheme('house')}
        className="h-11 justify-center group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:p-0"
      >
        <Stethoscope className="h-5 w-5 md:mr-2 group-data-[collapsible=icon]:mr-0" />
        <span className="hidden md:inline group-data-[collapsible=icon]:sr-only">Dr. House</span>
      </Button>
      <Button
        variant={theme === 'suits' ? 'default' : 'outline'}
        onClick={() => setTheme('suits')}
        className="h-11 justify-center group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:p-0"
      >
        <Briefcase className="h-5 w-5 md:mr-2 group-data-[collapsible=icon]:mr-0" />
        <span className="hidden md:inline group-data-[collapsible=icon]:sr-only">Harvey Specter</span>
      </Button>
    </div>
  );
}
