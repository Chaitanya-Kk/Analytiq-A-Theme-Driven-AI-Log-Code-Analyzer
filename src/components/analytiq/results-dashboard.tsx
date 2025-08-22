"use client";

import React from 'react';
import { FileText, BarChart2, AlertTriangle, Download, Quote } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { AnalyzeLogsOutput, Theme } from '@/lib/types';
import { SeverityBadge } from '@/components/analytiq/severity-badge';
import { SeverityChart } from '@/components/analytiq/severity-chart';

interface ResultsDashboardProps {
  output: AnalyzeLogsOutput | null;
  isLoading: boolean;
  theme: Theme;
}

const ResultItemSkeleton = () => (
  <Card>
    <CardHeader>
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full mt-2" />
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-6 w-28" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-16 w-full" />
    </CardContent>
  </Card>
);

export function ResultsDashboard({ output, isLoading, theme }: ResultsDashboardProps) {

  const handleExport = () => {
    if (!output) return;
    const reportData = `
Analytiq Log Analysis Report
============================
Theme: ${theme}
Date: ${new Date().toISOString()}

Trends:
${output.trends || 'No trends identified.'}

=========================
Analysis Results:
=========================

${output.analysisResults.map((item, index) => `
Issue #${index + 1}
-------------------------
Cause: ${item.cause}
Severity: ${item.severity}
Probability: ${item.probability * 100}%
Commentary: ${item.commentary}
Recommendation: ${item.recommendation}
`).join('\n')}
    `;
    const blob = new Blob([reportData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytiq-report-${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <ResultItemSkeleton />
        <ResultItemSkeleton />
      </div>
    );
  }

  if (!output) {
    return (
      <Card className="flex h-full min-h-[400px] items-center justify-center border-dashed shadow-inner">
        <div className="text-center text-muted-foreground">
          <FileText className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-lg font-semibold">Your analysis will appear here</h3>
          <p className="mt-1 text-sm">Submit your logs to get started.</p>
        </div>
      </Card>
    );
  }

  if (output.analysisResults.length === 0) {
    return (
       <Card className="flex h-full min-h-[400px] items-center justify-center border-dashed shadow-inner">
        <div className="text-center text-muted-foreground">
          <AlertTriangle className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-lg font-semibold">No issues found</h3>
          <p className="mt-1 text-sm">The analysis did not identify any specific issues in the provided logs.</p>
        </div>
      </Card>
    );
  }

  return (
    <Tabs defaultValue="results" className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TabsList>
          <TabsTrigger value="results">
            <FileText className="mr-2 h-4 w-4" />
            Analysis Results
          </TabsTrigger>
          <TabsTrigger value="trends">
            <BarChart2 className="mr-2 h-4 w-4" />
            Trends & Overview
          </TabsTrigger>
        </TabsList>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>
      <TabsContent value="results" className="mt-4 space-y-4">
        {output.analysisResults.map((item, index) => (
          <Card key={index} className="overflow-hidden shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{item.cause}</CardTitle>
              <CardDescription className="flex items-start gap-2 pt-2 italic text-muted-foreground">
                <Quote className="h-4 w-4 flex-shrink-0 mt-1 text-accent" />
                <span>{item.commentary}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <SeverityBadge severity={item.severity} />
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">Probability</span>
                  <span className="text-muted-foreground">{Math.round(item.probability * 100)}%</span>
                </div>
              </div>
              <Progress value={item.probability * 100} />
              <div>
                <h4 className="font-semibold">Recommendation</h4>
                <p className="mt-1 text-sm text-muted-foreground font-mono bg-muted p-3 rounded-md overflow-x-auto">{item.recommendation}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </TabsContent>
      <TabsContent value="trends" className="mt-4">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground">Severity Distribution</h4>
              <p className="text-sm text-muted-foreground mb-4">A breakdown of identified issues by severity.</p>
              <div className="h-[250px]">
                <SeverityChart results={output.analysisResults} />
              </div>
            </div>
            {output.trends && (
              <div>
                <h4 className="font-semibold text-foreground">Identified Trends</h4>
                <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">{output.trends}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
