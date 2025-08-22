
"use client";

import React, { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Briefcase, Bot, PanelLeft, Settings, Stethoscope, Code, FileText, LogOut } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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
import { useAuth } from '@/hooks/use-auth';


const analysisFormSchema = z.object({
  inputText: z.string().min(20, { message: 'Please provide at least 20 characters of input.' }).max(5000, { message: 'Input must be less than 5000 characters.' }),
  analysisType: z.enum(['logs', 'code']),
  apiKey: z.string().optional(),
});

export function AnalytiqPage() {
  const [commentaryTheme, setCommentaryTheme] = useState<Theme>('house');
  const [analysisOutput, setAnalysisOutput] = useState<AnalyzeOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const { setOpenMobile } = useSidebar();
  const { user, logout } = useAuth();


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
      <Sidebar>
        <div className="flex items-center gap-2 p-2">
            <div className="p-2 bg-primary/10 rounded-full">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
              <p className="text-xs text-muted-foreground">AI Log & Code Analyzer</p>
            </div>
          </div>

        <SidebarContent className="p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton isActive={true}>
                        <Bot />
                        Analyzer
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <Link href="/settings" className="w-full">
                        <SidebarMenuButton>
                            <Settings />
                            Settings
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarSeparator />
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col h-full">
              <FormField
                control={form.control}
                name="analysisType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Analysis Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-2"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                           <Label htmlFor="logs" className="flex items-center gap-2 cursor-pointer rounded-md border p-2 has-[input:checked]:bg-primary has-[input:checked]:text-primary-foreground has-[input:checked]:border-primary flex-1">
                            <FileText className="h-4 w-4" />
                            Logs
                           <FormControl>
                            <RadioGroupItem value="logs" id="logs" className="sr-only"/>
                          </FormControl>
                          </Label>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                           <Label htmlFor="code" className="flex items-center gap-2 cursor-pointer rounded-md border p-2 has-[input:checked]:bg-primary has-[input:checked]:text-primary-foreground has-[input:checked]:border-primary flex-1">
                            <Code className="h-4 w-4" />
                            Code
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
                    <FormLabel>{analysisType === 'logs' ? 'System Logs' : 'Code Snippet'}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={analysisType === 'logs' ? "Paste your system logs here..." : "Paste your code here to check for errors or get enhancement ideas..."}
                        className="min-h-[200px] resize-y flex-grow font-mono text-xs"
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
              
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Analyzing...' : `Analyze ${analysisType === 'logs' ? 'Logs' : 'Code'}`}
              </Button>
            </form>
          </Form>
        </SidebarContent>

        <SidebarFooter className="p-2">
          <ThemeSwitcher theme={commentaryTheme} setTheme={setCommentaryTheme} />
          <SidebarSeparator />
          <SidebarMenu>
            {user && (
                 <SidebarMenuItem>
                     <div className="flex items-center gap-2">
                         {user.photoURL && <Image src={user.photoURL} alt={user.displayName || 'user'} width={32} height={32} className="rounded-full" />}
                         <div className="flex flex-col">
                            <span className="text-sm font-semibold">{user.displayName}</span>
                            <span className="text-xs text-muted-foreground">{user.email}</span>
                         </div>
                     </div>
                 </SidebarMenuItem>
            )}
            <SidebarMenuItem>
                <SidebarMenuButton onClick={logout}>
                    <LogOut />
                    Logout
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
          />
        </div>
      </SidebarInset>
    </>
  );
}
