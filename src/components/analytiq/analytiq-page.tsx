"use client";

import React, { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Briefcase, Bot } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { analyzeLogs } from '@/ai/flows/analyze-logs';
import type { AnalyzeLogsOutput } from '@/ai/flows/analyze-logs';
import type { Severity, Theme } from '@/lib/types';
import { ThemeSwitcher } from '@/components/analytiq/theme-switcher';
import { ResultsDashboard } from '@/components/analytiq/results-dashboard';
import { ColorSchemeSwitcher } from '@/components/analytiq/color-scheme-switcher';
import Image from 'next/image';

const analysisFormSchema = z.object({
  logs: z.string().min(20, { message: 'Please provide at least 20 characters of logs.' }).max(5000, { message: 'Logs must be less than 5000 characters.' }),
  apiKey: z.string().optional(),
});

export function AnalytiqPage() {
  const [commentaryTheme, setCommentaryTheme] = useState<Theme>('house');
  const [severity, setSeverity] = useState<Severity>('All');
  const [analysisOutput, setAnalysisOutput] = useState<AnalyzeLogsOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof analysisFormSchema>>({
    resolver: zodResolver(analysisFormSchema),
    defaultValues: {
      logs: '',
      apiKey: '',
    },
  });

  const onSubmit = (values: z.infer<typeof analysisFormSchema>) => {
    startTransition(async () => {
      try {
        const result = await analyzeLogs({
          ...values,
          theme: commentaryTheme,
          ...(severity !== 'All' && { severity }),
        });
        setAnalysisOutput(result);
      } catch (error) {
        console.error('Analysis failed:', error);
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: 'An error occurred while analyzing the logs. Please try again.',
        });
      }
    });
  };

  const themeConfig = {
    house: {
      icon: <Image data-ai-hint="doctor pulling on a glove" src="https://firebasestorage.googleapis.com/v0/b/genkit-llm-77389.appspot.com/o/house.jpg?alt=media&token=e85842ea-8940-42eb-8276-85e7a561138a" alt="Dr. House" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />,
      title: "Dr. House's Diagnostics",
      description: "It's not Lupus. It's never Lupus. Let's see what we've got here.",
    },
    suits: {
      icon: <Briefcase className="h-12 w-12 text-primary" />,
      title: "Harvey Specter's Brief",
      description: "I don't play the odds, I play the man. Let's close this case.",
    },
  };

  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="absolute top-4 right-4">
        <ColorSchemeSwitcher />
      </div>
      <header className="mb-8 flex flex-col items-center text-center pt-8">
        <div className="mb-4 flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-full">
                <Bot className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Analytiq</h1>
        </div>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Your AI-powered log analysis partner. Paste your logs, choose your style, and get actionable insights with a thematic twist.
        </p>
        <ThemeSwitcher theme={commentaryTheme} setTheme={setCommentaryTheme} className="mt-6" />
      </header>

      <main className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card className="sticky top-8 shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">{themeConfig[commentaryTheme].icon}</div>
              <CardTitle className="text-2xl">{themeConfig[commentaryTheme].title}</CardTitle>
              <CardDescription>{themeConfig[commentaryTheme].description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="logs"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>System Logs</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Paste your system logs, application errors, network events, or security alerts here..."
                            className="min-h-[200px] resize-y"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormItem>
                      <FormLabel>Severity</FormLabel>
                      <Select onValueChange={(value) => setSeverity(value as Severity)} defaultValue={severity}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select severity" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="All">All Severities</SelectItem>
                          <SelectItem value="Critical">Critical</SelectItem>
                          <SelectItem value="Warning">Warning</SelectItem>
                          <SelectItem value="Info">Info</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                    <FormField
                      control={form.control}
                      name="apiKey"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>API Key (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter API key" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? 'Analyzing...' : 'Analyze Logs'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <ResultsDashboard output={analysisOutput} isLoading={isPending} theme={commentaryTheme} />
        </div>
      </main>
    </div>
  );
}
