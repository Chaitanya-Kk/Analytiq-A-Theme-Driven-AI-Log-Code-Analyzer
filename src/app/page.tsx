
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Code, FileText, ArrowRight, ShieldCheck, Zap, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeSwitcher } from '@/components/analytiq/theme-switcher';
import type { Theme } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

export default function HomePage() {
    const [theme, setTheme] = useState<Theme>('house');

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Bot className="h-8 w-8 text-primary" />
                        <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
                    </Link>
                    <Link href={`/analytiq?theme=${theme}`}>
                        <Button>
                            Launch Analyzer
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </header>
            
            <main className="flex-1">
                <section className="relative w-full py-20 md:py-32 lg:py-40">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                            <div className="flex flex-col items-start justify-center space-y-6">
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-foreground">
                                    Theme-Driven AI Analysis for Logs & Code
                                </h1>
                                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                    Get sharp, actionable insights from your logs and code snippets, delivered with the wit of Dr. House or the confidence of Harvey Specter.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                     <Link href={`/analytiq?theme=${theme}`}>
                                        <Button size="lg" className="text-lg">
                                            Start Analyzing
                                        </Button>
                                    </Link>
                                     <Link href={`/analytiq?demo=true&theme=${theme}`}>
                                        <Button size="lg" variant="outline" className="text-lg">
                                            View Demo
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                               <div className="relative w-full max-w-md">
                                    <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                                    <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                                    <Card className="relative z-10 shadow-2xl">
                                        <CardHeader>
                                            <CardTitle>Choose Your Persona</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ThemeSwitcher theme={theme} setTheme={setTheme} />
                                        </CardContent>
                                    </Card>
                               </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    Analytiq transforms raw data into intelligent, themed commentary in three simple steps.
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
                            <div className="grid gap-2 text-center">
                                <div className="flex justify-center items-center">
                                    <div className="flex items-center justify-center rounded-full bg-primary/10 p-4 mb-4">
                                        <FileText className="h-10 w-10 text-primary" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold">1. Submit Your Data</h3>
                                <p className="text-muted-foreground">Paste in your system logs or a code snippet that needs review. No setup required.</p>
                            </div>
                            <div className="grid gap-2 text-center">
                                <div className="flex justify-center items-center">
                                    <div className="flex items-center justify-center rounded-full bg-primary/10 p-4 mb-4">
                                        <Bot className="h-10 w-10 text-primary" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold">2. Choose a Theme</h3>
                                <p className="text-muted-foreground">Select your preferred AI persona—Dr. House for biting diagnostics or Harvey Specter for strategic takedowns.</p>
                            </div>
                            <div className="grid gap-2 text-center">
                               <div className="flex justify-center items-center">
                                    <div className="flex items-center justify-center rounded-full bg-primary/10 p-4 mb-4">
                                        <Code className="h-10 w-10 text-primary" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold">3. Get Actionable Insights</h3>
                                <p className="text-muted-foreground">Receive a detailed analysis, complete with severity, cause, and a themed recommendation.</p>
                            </div>
                        </div>
                    </div>
                </section>

                 <section className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                        <div className="space-y-3">
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">The Ultimate Developer Assistant</h2>
                            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                From debugging complex logs to enhancing your code, Analytiq is the copilot you need.
                            </p>
                        </div>
                        <div className="mx-auto w-full max-w-4xl">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8">
                                <div className="flex flex-col items-center space-y-2">
                                    <ShieldCheck className="h-10 w-10 text-primary" />
                                    <h3 className="text-lg font-bold">Error Detection</h3>
                                    <p className="text-sm text-muted-foreground">Find critical errors in logs and code with pinpoint accuracy.</p>
                                </div>
                                <div className="flex flex-col items-center space-y-2">
                                    <Zap className="h-10 w-10 text-primary" />
                                    <h3 className="text-lg font-bold">Code Enhancement</h3>
                                    <p className="text-sm text-muted-foreground">Get smart suggestions to refactor and optimize your code.</p>
                                </div>
                                <div className="flex flex-col items-center space-y-2">
                                    <SlidersHorizontal className="h-10 w-10 text-primary" />
                                    <h3 className="text-lg font-bold">Themed Personas</h3>
                                    <p className="text-sm text-muted-foreground">Choose an AI personality that matches your style for a unique experience.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
                    <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                        <div className="space-y-3">
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Ready to Dive In?</h2>
                            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Launch the analyzer or take a guided tour with our one-click demo.
                            </p>
                        </div>
                        <div className="mx-auto mt-6 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                            <Link href={`/analytiq?theme=${theme}`}>
                                <Button size="lg">Launch Analyzer</Button>
                            </Link>
                            <Link href={`/analytiq?demo=true&theme=${theme}`}>
                                <Button size="lg" variant="outline">View Demo</Button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
             <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-muted-foreground">&copy; 2024 Analytiq. All rights reserved.</p>
                <div className="sm:ml-auto flex items-center gap-4">
                    <p className="text-xs text-muted-foreground">
                        Contact: <a href="mailto:chaitanya.kamble24@vit.edu" className="underline underline-offset-4 hover:text-foreground">Chaitanya Kamble</a>
                    </p>
                </div>
            </footer>
        </div>
    );
}
