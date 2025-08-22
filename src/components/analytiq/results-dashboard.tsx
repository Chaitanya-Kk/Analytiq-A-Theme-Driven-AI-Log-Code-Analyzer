
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FileText, BarChart2, AlertTriangle, Download, Quote, Bot } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AnalyzeLogsOutput, AnalysisResultItem } from '@/lib/types';
import type { Theme } from '@/lib/types';
import { SeverityBadge } from '@/components/analytiq/severity-badge';
import { SeverityChart } from '@/components/analytiq/severity-chart';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { generateCharacterImage } from '@/ai/flows/generate-character-image';

interface ResultsDashboardProps {
  output: AnalyzeLogsOutput | null;
  isLoading: boolean;
  theme: Theme;
}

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

const CharacterImage = ({ item, theme, className }: { item: AnalysisResultItem, theme: Theme, className?: string }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    setImageUrl(null);
    setIsGenerating(true);
    const generate = async () => {
      try {
        const imageResult = await generateCharacterImage({
          analysisItem: item,
          theme: theme,
        });
        setImageUrl(imageResult.imageUrl);
      } catch (error) {
        console.error("Failed to generate character image:", error);
      } finally {
        setIsGenerating(false);
      }
    };
    generate();
  }, [item, theme]);


  if (isGenerating) {
    return <Skeleton className={cn("h-48 w-48 rounded-lg", className)} />;
  }
  if (imageUrl) {
    const hint = theme === 'house' ? 'doctor expression' : 'lawyer suit expression';
    return <Image data-ai-hint={hint} src={imageUrl} alt={theme === 'house' ? 'Dr. House' : 'Harvey Specter'} width={192} height={192} className={cn("h-48 w-48 rounded-lg object-cover shadow-lg", className)} />;
  }
  return null;
};


const AnalysisResult = ({ item, theme }: { item: AnalysisResultItem; theme: Theme }) => {
  return (
    <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-48 flex-shrink-0">
            <CharacterImage item={item} theme={theme} className="w-full h-auto md:w-48 md:h-48"/>
        </div>
        <Card className="overflow-hidden shadow-md flex-1">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{item.cause}</CardTitle>
                    <SeverityBadge severity={item.severity} />
                </div>
                <CardDescription className="flex items-start gap-2 pt-2 italic text-muted-foreground">
                <Quote className="h-4 w-4 flex-shrink-0 mt-1 text-accent" />
                <span>{item.commentary}</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-sm">
                    <span className="font-medium text-foreground">Probability: </span>
                    <span className="text-muted-foreground">{Math.round(item.probability * 100)}%</span>
                    <Progress value={item.probability * 100} className="mt-1 h-1.5"/>
                </div>
                <div>
                <h4 className="font-semibold">Recommendation</h4>
                <p className="mt-1 text-sm text-muted-foreground font-mono bg-muted p-3 rounded-md overflow-x-auto">{item.recommendation}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
};


export function ResultsDashboard({ output, isLoading, theme }: ResultsDashboardProps) {

  const handleExport = () => {
    if (!output) return;
    const reportData = `
Analytiq Log Analysis Report
============================
Theme: ${theme}
Date: ${new Date().toISOString()}

Intro:
${output.intro}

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
      <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
              <Bot className="h-12 w-12 text-primary" />
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">Ready for Analysis</h3>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">
              Submit your logs using the form on the left to begin the diagnostic process. Your results will appear here.
          </p>
      </div>
    );
  }

  if (output.analysisResults.length === 0) {
    return (
       <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" />
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">No Issues Found</h3>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">The analysis did not identify any specific issues in the provided logs. All clear!</p>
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
              Trends & Overview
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
