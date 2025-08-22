
"use client";

import React, { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Briefcase, Bot, PanelLeft, Settings, Stethoscope } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { analyzeLogs } from '@/ai/flows/analyze-logs';
import { generateCharacterImage } from '@/ai/flows/generate-character-image';
import type { AnalyzeLogsOutput } from '@/ai/flows/analyze-logs';
import type { Severity, Theme } from '@/lib/types';
import { ThemeSwitcher } from '@/components/analytiq/theme-switcher';
import { ResultsDashboard } from '@/components/analytiq/results-dashboard';
import { ColorSchemeSwitcher } from '@/components/analytiq/color-scheme-switcher';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarSeparator, SidebarTrigger } from '@/components/ui/sidebar';

const analysisFormSchema = z.object({
  logs: z.string().min(20, { message: 'Please provide at least 20 characters of logs.' }).max(5000, { message: 'Logs must be less than 5000 characters.' }),
  apiKey: z.string().optional(),
});

export function AnalytiqPage() {
  const [commentaryTheme, setCommentaryTheme] = useState<Theme>('house');
  const [severity, setSeverity] = useState<Severity>('All');
  const [analysisOutput, setAnalysisOutput] = useState<AnalyzeLogsOutput | null>(null);
  const [characterImageUrl, setCharacterImageUrl] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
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
        setAnalysisOutput(null);
        setCharacterImageUrl(null);
        setIsGeneratingImage(true);

        const result = await analyzeLogs({
          ...values,
          theme: commentaryTheme,
          ...(severity !== 'All' && { severity }),
        });
        setAnalysisOutput(result);

        if (result && result.analysisResults.length > 0) {
          try {
            const imageResult = await generateCharacterImage({
              analysis: result,
              theme: commentaryTheme,
            });
            setCharacterImageUrl(imageResult.imageUrl);
          } catch (imageError) {
             console.error('Image generation failed:', imageError);
             // Do not show toast for this as it's a secondary feature
          } finally {
            setIsGeneratingImage(false);
          }
        } else {
            setIsGeneratingImage(false);
        }
      } catch (error) {
        console.error('Analysis failed:', error);
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: 'An error occurred while analyzing the logs. Please try again.',
        });
        setIsGeneratingImage(false);
      }
    });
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

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-full">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
              <p className="text-xs text-muted-foreground">AI Log Analyzer</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="p-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col h-full">
              <FormField
                control={form.control}
                name="logs"
                render={({ field }) => (
                  <FormItem className="flex-grow flex flex-col">
                    <FormLabel>System Logs</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your system logs here..."
                        className="min-h-[200px] resize-y flex-grow"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-2">
                <FormLabel>Analysis Options</FormLabel>
                <div className="grid grid-cols-1 gap-2">
                    <FormItem>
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
                          <FormControl>
                            <Input placeholder="API Key (Optional)" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                </div>
              </div>
              
              <Button type="submit" className="w-full" disabled={isPending || isGeneratingImage}>
                {isPending ? 'Analyzing...' : isGeneratingImage ? 'Generating Persona...' : 'Analyze Logs'}
              </Button>
            </form>
          </Form>
        </SidebarContent>

        <SidebarFooter className="p-2">
          <ThemeSwitcher theme={commentaryTheme} setTheme={setCommentaryTheme} />
          <SidebarSeparator />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings />
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <ColorSchemeSwitcher />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8 h-full">
          <div className="flex items-center gap-4 mb-8">
            <SidebarTrigger className="md:hidden">
              <PanelLeft/>
            </SidebarTrigger>
            <div className="flex items-center gap-3">
              {themeConfig[commentaryTheme].icon}
              <h2 className="text-2xl font-bold text-foreground">{themeConfig[commentaryTheme].title}</h2>
            </div>
          </div>
          <ResultsDashboard 
            output={analysisOutput} 
            isLoading={isPending} 
            theme={commentaryTheme} 
            characterImageUrl={characterImageUrl} 
            isGeneratingImage={isGeneratingImage}
          />
        </div>
      </SidebarInset>
    </>
  );
}
