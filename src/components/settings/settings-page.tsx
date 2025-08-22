
"use client";

import React from 'react';
import {
    Bot,
    Home,
    PanelLeft,
    Settings,
} from 'lucide-react';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarInset,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarSeparator,
    SidebarTrigger
} from '@/components/ui/sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { ColorSchemeSwitcher } from '@/components/analytiq/color-scheme-switcher';
import Link from 'next/link';

export function SettingsPage() {

    return (
        <>
            <Sidebar collapsible="icon">
                 <div className="flex items-center gap-2 p-4 border-b border-border/20 justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Bot className="h-8 w-8 text-primary"/>
                        </div>
                        <div className="group-data-[collapsible=icon]:hidden">
                            <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
                            <p className="text-xs text-muted-foreground">Settings</p>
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
                            <Link href="/analytiq" className="w-full">
                                <SidebarMenuButton tooltip="Analyzer">
                                    <Bot />
                                    <span>Analyzer</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                             <Link href="/settings" className="w-full">
                                <SidebarMenuButton isActive={true} tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                 </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarContent>

                <SidebarFooter className="p-2 border-t border-border/20">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <ColorSchemeSwitcher/>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-4 sm:p-6 lg:p-8 h-full">
                    <header className="flex items-center gap-4 mb-8">
                        <SidebarTrigger className="md:hidden">
                            <PanelLeft/>
                        </SidebarTrigger>
                        <div className="flex items-center gap-3">
                            <Settings className="h-8 w-8 text-primary"/>
                            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
                        </div>
                    </header>
                    <main>
                    <Card className="border-border/60">
                        <CardHeader>
                            <CardTitle>General Settings</CardTitle>
                            <CardDescription>Manage your application settings.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border border-border/60">
                                <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                                    <span>Email Notifications</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive emails about your account activity.
                                    </span>
                                </Label>
                                <Switch id="email-notifications" />
                            </div>
                            <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border border-border/60">
                                <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                                    <span>Push Notifications</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive push notifications on your devices.
                                    </span>
                                </Label>
                                <Switch id="push-notifications" />
                            </div>
                             <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border border-border/60">
                                <Label htmlFor="marketing-emails" className="flex flex-col space-y-1">
                                    <span>Marketing Emails</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive marketing and promotional emails.
                                    </span>
                                </Label>
                                <Switch id="marketing-emails" defaultChecked/>
                            </div>
                             <Button>Save Changes</Button>
                        </CardContent>
                    </Card>
                    </main>
                </div>
            </SidebarInset>
        </>
    );
}
