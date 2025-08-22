
"use client";

import React from 'react';
import {
    Bot,
    Home,
    PanelLeft,
    Settings,
    KeyRound,
    Palette,
    Bell,
    Save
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
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export function SettingsPage() {
    const { toast } = useToast();

    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your changes have been successfully saved.",
        });
    };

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

                 <SidebarFooter className="p-2 mt-auto border-t border-border/20 group-data-[collapsible=icon]:-m-2 group-data-[collapsible=icon]:p-0">
                    <div className="group-data-[collapsible=icon]:p-2 space-y-2">
                        <Button className="w-full group-data-[collapsible=icon]:aspect-square group-data-[collapsible=icon]:p-2" onClick={handleSaveChanges}>
                            <Save className="h-5 w-5" />
                            <span className="group-data-[collapsible=icon]:sr-only">Save Changes</span>
                        </Button>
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
                            <Settings className="h-8 w-8 text-primary"/>
                            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
                        </div>
                    </header>
                    <main className="space-y-8">
                        <Card className="border-border/60">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                     <KeyRound className="h-6 w-6 text-primary"/>
                                    <div>
                                        <CardTitle>API Keys</CardTitle>
                                        <CardDescription>Manage your API keys for external services.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="genkit-api-key">Genkit API Key</Label>
                                    <Input id="genkit-api-key" placeholder="Enter your Genkit API key" type="password" />
                                    <p className="text-xs text-muted-foreground">Your key is stored securely and only used for analysis.</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-border/60">
                            <CardHeader>
                                 <div className="flex items-center gap-3">
                                     <Palette className="h-6 w-6 text-primary"/>
                                    <div>
                                        <CardTitle>Appearance</CardTitle>
                                        <CardDescription>Customize the look and feel of the application.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ColorSchemeSwitcher />
                            </CardContent>
                        </Card>

                        <Card className="border-border/60">
                             <CardHeader>
                                 <div className="flex items-center gap-3">
                                     <Bell className="h-6 w-6 text-primary"/>
                                    <div>
                                        <CardTitle>Notifications</CardTitle>
                                        <CardDescription>Manage how you receive notifications.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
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
                                    <Switch id="push-notifications" defaultChecked/>
                                </div>
                            </CardContent>
                        </Card>
                    </main>
                </div>
            </SidebarInset>
        </>
    );
}
