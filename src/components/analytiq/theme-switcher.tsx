
"use client";

import React from 'react';
import { Stethoscope, Briefcase } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { Theme } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ThemeSwitcherProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  className?: string;
}

export function ThemeSwitcher({ theme, setTheme, className }: ThemeSwitcherProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-2 w-full', className)}>
      <Button
        variant={theme === 'house' ? 'default' : 'outline'}
        onClick={() => setTheme('house')}
        className="h-11"
      >
        <Stethoscope className="h-5 w-5 mr-2" />
        Dr. House
      </Button>
      <Button
        variant={theme === 'suits' ? 'default' : 'outline'}
        onClick={() => setTheme('suits')}
        className="h-11"
      >
        <Briefcase className="h-5 w-5 mr-2" />
        Harvey Specter
      </Button>
    </div>
  );
}
