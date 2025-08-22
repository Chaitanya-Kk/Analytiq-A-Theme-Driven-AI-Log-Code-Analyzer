"use client";

import React, { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import type { AnalysisResultItem } from '@/lib/types';

const chartConfig = {
  Info: {
    label: 'Info',
    color: 'hsl(var(--chart-1))',
  },
  Warning: {
    label: 'Warning',
    color: 'hsl(var(--chart-2))',
  },
  Critical: {
    label: 'Critical',
    color: 'hsl(var(--destructive))',
  },
} satisfies ChartConfig;

export function SeverityChart({ results }: SeverityChartProps) {
  const chartData = useMemo(() => {
    const counts = results.reduce(
      (acc, item) => {
        acc[item.severity] = (acc[item.severity] || 0) + 1;
        return acc;
      },
      {} as Record<AnalysisResultItem['severity'], number>
    );

    return [{ 
      name: 'Severity Count', 
      Info: counts.Info || 0, 
      Warning: counts.Warning || 0, 
      Critical: counts.Critical || 0 
    }];
  }, [results]);

  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <ResponsiveContainer>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tick={false}
            axisLine={false}
          />
          <YAxis allowDecimals={false} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="Info" fill="var(--color-Info)" radius={4} />
          <Bar dataKey="Warning" fill="var(--color-Warning)" radius={4} />
          <Bar dataKey="Critical" fill="var(--color-Critical)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
