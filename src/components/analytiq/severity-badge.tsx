"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, AlertTriangle, Info } from 'lucide-react';
import type { AnalysisResultItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SeverityBadgeProps {
  severity: AnalysisResultItem['severity'];
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const severityConfig = {
    Critical: {
      icon: <ShieldAlert className="h-3.5 w-3.5" />,
      variant: 'destructive' as const,
    },
    Warning: {
      icon: <AlertTriangle className="h-3.5 w-3.5" />,
      variant: 'secondary' as const,
      className: 'bg-amber-400/80 text-amber-950 hover:bg-amber-400/70 border-amber-400/80'
    },
    Info: {
      icon: <Info className="h-3.5 w-3.5" />,
      variant: 'default' as const,
      className: 'bg-primary/90 hover:bg-primary/80'
    },
  };

  const config = severityConfig[severity];

  return (
    <Badge variant={config.variant} className={cn("flex items-center gap-1.5 capitalize", config.className)}>
      {config.icon}
      <span>{severity}</span>
    </Badge>
  );
}
