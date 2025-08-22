
"use client";

import React, { useState, useTransition, Suspense, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Briefcase, Bot, PanelLeft, Settings, Stethoscope, Code, FileText, Home } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { analyzeInput } from '@/ai/flows/analyze-logs';
import type { AnalyzeOutput } from '@/lib/types';
import type { Theme } from '@/lib/types';
import { ThemeSwitcher } from '@/components/analytiq/theme-switcher';
import { ResultsDashboard } from '@/components/analytiq/results-dashboard';
import { ColorSchemeSwitcher } from '@/components/analytiq/color-scheme-switcher';
import { Sidebar, SidebarContent, SidebarFooter, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarSeparator, SidebarTrigger } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSidebar } from '@/components/ui/sidebar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { demoLogData, demoCodeData } from '@/lib/demo-data';


const analysisFormSchema = z.object({
  inputText: z.string().min(20, { message: 'Please provide at least 20 characters of input.' }).max(5000, { message: 'Input must be less than 5000 characters.' }),
  analysisType: z.enum(['logs', 'code']),
  apiKey: z.string().optional(),
});

function AnalytiqPageComponent() {
  const searchParams = useSearchParams();
  const initialTheme = searchParams.get('theme') as Theme | null;
  const isDemoMode = searchParams.get('demo') === 'true';

  const [commentaryTheme, setCommentaryTheme] = useState<Theme>(initialTheme || 'house');
  const [analysisOutput, setAnalysisOutput] = useState<AnalyzeOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const { setOpenMobile } = useSidebar();


  const form = useForm<z.infer<typeof analysisFormSchema>>({
    resolver: zodResolver(analysisFormSchema),
    defaultValues: {
      inputText: '',
      analysisType: 'logs',
      apiKey: '',
    },
  });

  const onSubmit = (values: z.infer<typeof analysisFormSchema>) => {
    startTransition(async () => {
      try {
        setAnalysisOutput(null);

        if (values.analysisType === 'logs') {
          const errorKeywords = ['error', 'failed', 'exception', 'critical', 'fatal', 'denied', 'refused', 'timeout'];
          const errorLogs = values.inputText
            .split('\n')
            .filter(line => errorKeywords.some(keyword => line.toLowerCase().includes(keyword)))
            .join('\n');
          
          if (errorLogs.trim().length === 0) {
            toast({
              variant: 'default',
              title: 'No Errors Found',
              description: 'The provided logs do not seem to contain any errors to analyze.',
            });
            setAnalysisOutput({ analysisResults: [], intro: '', outro: '' });
            return;
          }
        }
        
        const result = await analyzeInput({
          inputText: values.inputText,
          analysisType: values.analysisType,
          apiKey: values.apiKey,
          theme: commentaryTheme,
        });
        setAnalysisOutput(result);
        
        if (isMobile) {
            setOpenMobile(false);
        }

      } catch (error) {
        console.error('Analysis failed:', error);
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: 'An error occurred during the analysis. Please try again.',
        });
      }
    });
  };

  useEffect(() => {
    if (isDemoMode) {
      form.setValue('analysisType', 'logs');
      form.setValue('inputText', demoLogData);
      // Automatically submit the form for the demo
      form.handleSubmit(onSubmit)();
    }
  }, [isDemoMode]);


  const handleDemoSwitch = (type: 'logs' | 'code') => {
    if (isDemoMode) {
        const demoData = type === 'logs' ? demoLogData : demoCodeData;
        form.setValue('analysisType', type);
        form.setValue('inputText', demoData);
        form.handleSubmit(onSubmit)();
    }
  };


  const themeConfig = {
    house: {
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      title: "Dr. House's Diagnostics",
    },
    suits: {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Harvey Specter's Brief",
    },
  };

  const analysisType = form.watch('analysisType');

  return (
    <>
      <Sidebar collapsible="icon">
        <div className="flex items-center gap-2 p-4 border-b border-border/20 justify-between">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
                <div className="group-data-[collapsible=icon]:hidden">
                  <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
                  <p className="text-xs text-muted-foreground">AI Log & Code Analyzer</p>
                </div>
            </div>
            <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
          </div>

        <SidebarContent className="p-2">
            <SidebarMenu>
                 <SidebarMenuItem>
                    <Link href="/" className="w-full">
                        <SidebarMenuButton tooltip="Home">
                            <Home />
                            <span>Home</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton isActive={true} tooltip="Analyzer">
                        <Bot />
                        <span>Analyzer</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <Link href="/settings" className="w-full">
                        <SidebarMenuButton tooltip="Settings">
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarSeparator />
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col h-full p-2 group-data-[collapsible=icon]:-m-2 group-data-[collapsible=icon]:p-0">
              <div className="group-data-[collapsible=icon]:p-2 space-y-4">
              <FormField
                control={form.control}
                name="analysisType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="group-data-[collapsible=icon]:sr-only">Analysis Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={(value) => {
                            field.onChange(value);
                            handleDemoSwitch(value as 'logs' | 'code');
                        }}
                        value={field.value}
                        className="grid grid-cols-2 gap-2 group-data-[collapsible=icon]:grid-cols-1"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                           <Label htmlFor="logs" className="flex items-center gap-2 cursor-pointer rounded-md border p-2 has-[input:checked]:bg-primary has-[input:checked]:text-primary-foreground has-[input:checked]:border-primary flex-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:p-0">
                            <FileText className="h-4 w-4" />
                            <span className="group-data-[collapsible=icon]:sr-only">Logs</span>
                           <FormControl>
                            <RadioGroupItem value="logs" id="logs" className="sr-only"/>
                          </FormControl>
                          </Label>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                           <Label htmlFor="code" className="flex items-center gap-2 cursor-pointer rounded-md border p-2 has-[input:checked]:bg-primary has-[input:checked]:text-primary-foreground has-[input:checked]:border-primary flex-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:p-0">
                            <Code className="h-4 w-4" />
                            <span className="group-data-[collapsible=icon]:sr-only">Code</span>
                           <FormControl>
                            <RadioGroupItem value="code" id="code" className="sr-only"/>
                          </FormControl>
                          </Label>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="inputText"
                render={({ field }) => (
                  <FormItem className="flex-grow flex flex-col">
                    <FormLabel className="group-data-[collapsible=icon]:sr-only">{analysisType === 'logs' ? 'System Logs' : 'Code Snippet'}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={analysisType === 'logs' ? "Paste your system logs here..." : "Paste your code here to check for errors or get enhancement ideas..."}
                        className="min-h-[200px] resize-y flex-grow font-mono text-xs group-data-[collapsible=icon]:hidden"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-2">
                <FormLabel className="group-data-[collapsible=icon]:sr-only">Analysis Options</FormLabel>
                <div className="grid grid-cols-1 gap-2">
                    <FormField
                      control={form.control}
                      name="apiKey"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="API Key (Optional)" {...field}  className="group-data-[collapsible=icon]:hidden"/>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                </div>
              </div>
              </div>
              <Button type="submit" className="w-full group-data-[collapsible=icon]:aspect-square group-data-[collapsible=icon]:p-2" disabled={isPending}>
                <Bot className="h-5 w-5" />
                <span className="group-data-[collapsible=icon]:sr-only">{isPending ? 'Analyzing...' : `Analyze ${analysisType === 'logs' ? 'Logs' : 'Code'}`}</span>
              </Button>
            </form>
          </Form>
        </SidebarContent>

        <SidebarFooter className="p-2 border-t border-border/20 group-data-[collapsible=icon]:-m-2 group-data-[collapsible=icon]:p-0">
          <div className="group-data-[collapsible=icon]:p-2 space-y-2">
            <ThemeSwitcher theme={commentaryTheme} setTheme={setCommentaryTheme} />
            <SidebarSeparator />
            <SidebarMenu>
               <SidebarMenuItem>
                  <ColorSchemeSwitcher />
              </SidebarMenuItem>
            </SidebarMenu>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8 h-full">
          <header className="flex items-center gap-4 mb-8">
            <SidebarTrigger className="md:hidden">
              <PanelLeft/>
            </SidebarTrigger>
            <div className="flex items-center gap-3">
              {themeConfig[commentaryTheme].icon}
              <h2 className="text-2xl font-bold text-foreground">{themeConfig[commentaryTheme].title}</h2>
            </div>
          </header>
          <main>
            <ResultsDashboard 
              output={analysisOutput} 
              isLoading={isPending} 
              theme={commentaryTheme}
              isDemo={isDemoMode}
            />
          </main>
        </div>
      </SidebarInset>
    </>
  );
}

export function AnalytiqPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AnalytiqPageComponent />
    </Suspense>
  )
}
