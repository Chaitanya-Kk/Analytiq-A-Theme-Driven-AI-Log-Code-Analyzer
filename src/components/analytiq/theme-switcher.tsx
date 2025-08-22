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
    <TooltipProvider>
      <div className={cn('inline-flex items-center rounded-lg bg-muted p-1', className)}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={theme === 'house' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTheme('house')}
              className={cn('rounded-md px-3', theme === 'house' && 'shadow-sm')}
            >
              <Stethoscope className="h-5 w-5" />
              <span className="ml-2 hidden sm:inline">Dr. House</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Witty, sarcastic, diagnostic remarks</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={theme === 'suits' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTheme('suits')}
              className={cn('rounded-md px-3', theme === 'suits' && 'shadow-sm')}
            >
              <Briefcase className="h-5 w-5" />
              <span className="ml-2 hidden sm:inline">Harvey Specter</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Sharp, strategic guidance</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
