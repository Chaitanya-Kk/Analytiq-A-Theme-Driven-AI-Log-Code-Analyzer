
"use client";

import React from 'react';
import Image from 'next/image';
import { FileText, BarChart2, AlertTriangle, Download, Quote, Bot } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AnalyzeOutput, AnalysisResultItem } from '@/lib/types';
import type { Theme } from '@/lib/types';
import { SeverityBadge } from '@/components/analytiq/severity-badge';
import { SeverityChart } from '@/components/analytiq/severity-chart';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ResultsDashboardProps {
  output: AnalyzeOutput | null;
  isLoading: boolean;
  theme: Theme;
  isDemo: boolean;
}

const themeImageMap: Record<Theme, Record<AnalysisResultItem['severity'], string>> = {
    house: {
        'Critical': 'https://i.pinimg.com/736x/bc/9a/3c/bc9a3cf371ffd151c53d91f69413fc20.jpg',
        'Warning': 'https://i.pinimg.com/1200x/5a/83/b8/5a83b8c733c8216af9c6c6c19959bf1e.jpg',
        'Info': 'https://i.pinimg.com/736x/d1/a1/3f/d1a13f2b4e29c0887b2692c6421ffc4f.jpg',
    },
    suits: {
        'Critical': 'https://i.pinimg.com/736x/0a/c8/d6/0ac8d622dc60bbf40d172181d836f287.jpg',
        'Warning': 'https://i.pinimg.com/736x/f5/8c/68/f58c68689a8e790dd5e3a7368c0e0072.jpg',
        'Info': 'https://i.pinimg.com/736x/df/a7/ba/dfa7ba67f3f28a63ed186415de48708f.jpg'
    }
};

const ResultItemSkeleton = () => (
    <div className="space-y-6">
        <div className="flex gap-6">
            <Skeleton className="h-48 w-48 rounded-lg hidden md:block" />
            <div className="flex-1 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-10 w-1/2" />
            </div>
        </div>
         <div className="flex gap-6">
            <Skeleton className="h-48 w-48 rounded-lg hidden md:block" />
            <div className="flex-1 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-10 w-1/2" />
            </div>
        </div>
    </div>
);

const AnalysisResult = ({ item, theme }: { item: AnalysisResultItem; theme: Theme }) => {
  const imageUrl = themeImageMap[theme][item.severity];
  const hint = theme === 'house' ? 'doctor expression' : 'lawyer suit expression';

  return (
    <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-48 flex-shrink-0">
             <Image data-ai-hint={hint} src={imageUrl} alt={theme === 'house' ? 'Dr. House' : 'Harvey Specter'} width={192} height={192} className="w-full h-auto md:w-48 md:h-48 rounded-lg object-cover shadow-lg border" />
        </div>
        <Card className="overflow-hidden shadow-md flex-1 border-border/60">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-mono">{item.cause}</CardTitle>
                    <SeverityBadge severity={item.severity} />
                </div>
                <CardDescription className="flex items-start gap-2 pt-2 italic text-muted-foreground">
                <Quote className="h-4 w-4 flex-shrink-0 mt-1 text-accent" />
                <span>{item.commentary}</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-sm">
                    <span className="font-medium text-foreground">Confidence: </span> 
                    <span className="text-muted-foreground">{Math.round(item.probability * 100)}%</span>
                    <Progress value={item.probability * 100} className="mt-1 h-1.5"/>
                </div>
                <div>
                <h4 className="font-semibold">Recommendation</h4>
                <p className="mt-1 text-sm text-muted-foreground font-mono bg-muted/50 p-3 rounded-md overflow-x-auto border">{item.recommendation}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
};


export function ResultsDashboard({ output, isLoading, theme, isDemo }: ResultsDashboardProps) {

  const handleExport = () => {
    if (!output) return;
    const reportData = `
Analytiq Analysis Report
============================
Theme: ${theme}
Date: ${new Date().toISOString()}

Intro:
${output.intro}

Trends / Summary:
${output.trends || 'No overall trends identified.'}

=========================
Analysis Results:
=========================

${output.analysisResults.map((item, index) => `
Item #${index + 1}
-------------------------
Subject: ${item.cause}
Severity: ${item.severity}
Confidence: ${item.probability * 100}%
Commentary: ${item.commentary}
Recommendation: ${item.recommendation}
`).join('\n')}

Outro:
${output.outro}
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
    return <ResultItemSkeleton />;
  }

  if (!output) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border/80 bg-card p-12 text-center">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
              <Bot className="h-12 w-12 text-primary" />
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">Ready for Analysis</h3>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">
              { isDemo ? 'Running demo analysis...' : 'Choose an analysis type and submit your logs or code to begin the diagnostic process. Your results will appear here.'}
          </p>
      </div>
    );
  }

  if (output.analysisResults.length === 0) {
    return (
       <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border/80 bg-card p-12 text-center">
          <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" />
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">No Issues Found</h3>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">The analysis did not identify any specific issues in the provided input. All clear!</p>
        </div>
    );
  }

  return (
    <div className="space-y-6">
       <Alert className="border-primary/50 text-primary-foreground bg-primary/10">
          <Quote className="h-5 w-5 text-primary" />
          <AlertTitle className="text-primary font-bold">
            {theme === 'house' ? "House's Orders" : "Harvey's Verdict"}
          </AlertTitle>
          <AlertDescription className="text-primary/90">
            {output.intro}
          </AlertDescription>
        </Alert>

      <Tabs defaultValue="results" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList>
            <TabsTrigger value="results">
              <FileText className="mr-2 h-4 w-4" />
              Analysis Results ({output.analysisResults.length})
            </TabsTrigger>
            <TabsTrigger value="trends">
              <BarChart2 className="mr-2 h-4 w-4" />
              Overview
            </TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
        <TabsContent value="results" className="mt-4 space-y-8">
          {output.analysisResults.map((item, index) => (
            <AnalysisResult key={index} item={item} theme={theme} />
          ))}
        </TabsContent>
        <TabsContent value="trends" className="mt-4">
          <Card className="shadow-md border-border/60">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground">Severity Distribution</h4>
                <p className="text-sm text-muted-foreground mb-4">A breakdown of identified items by severity.</p>
                <div className="h-[250px]">
                  <SeverityChart results={output.analysisResults} />
                </div>
              </div>
              {output.trends && (
                <div>
                  <h4 className="font-semibold text-foreground">Overall Trends & Summary</h4>
                  <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">{output.trends}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Alert className="border-accent/50 text-accent-foreground bg-accent/10">
        <Quote className="h-5 w-5 text-accent" />
        <AlertTitle className="text-accent font-bold">
            {theme === 'house' ? "Final Diagnosis" : "Case Closed"}
        </AlertTitle>
        <AlertDescription className="text-accent/90">
          {output.outro}
        </AlertDescription>
      </Alert>
    </div>
  );
}
