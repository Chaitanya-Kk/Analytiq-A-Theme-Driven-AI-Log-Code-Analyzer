
"use client";

import React from 'react';
import {
    Bot,
    Briefcase,
    Code,
    FileText,
    LogOut,
    PanelLeft,
    Settings,
    Stethoscope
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
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { ColorSchemeSwitcher } from '@/components/analytiq/color-scheme-switcher';
import Link from 'next/link';

export function SettingsPage() {
    const { user, logout } = useAuth();

    return (
        <>
            <Sidebar>
                <div className="flex items-center gap-2 p-2">
                    <div className="p-2 bg-primary/10 rounded-full">
                        <Bot className="h-8 w-8 text-primary"/>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-foreground">Analytiq</h1>
                        <p className="text-xs text-muted-foreground">AI Log & Code Analyzer</p>
                    </div>
                </div>

                <SidebarContent className="p-2">
                     <SidebarMenu>
                        <SidebarMenuItem>
                            <Link href="/analytiq" className="w-full">
                                <SidebarMenuButton>
                                    <Bot />
                                    Analyzer
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                             <Link href="/settings" className="w-full">
                                <SidebarMenuButton isActive={true}>
                                    <Settings />
                                    Settings
                                 </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarContent>

                <SidebarFooter className="p-2">
                    <SidebarSeparator/>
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
                                <LogOut/>
                                Logout
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <ColorSchemeSwitcher/>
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
                            <Settings className="h-8 w-8 text-primary"/>
                            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
                        </div>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>General Settings</CardTitle>
                            <CardDescription>Manage your application settings.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                                    <span>Email Notifications</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive emails about your account activity.
                                    </span>
                                </Label>
                                <Switch id="email-notifications" />
                            </div>
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                                    <span>Push Notifications</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive push notifications on your devices.
                                    </span>
                                </Label>
                                <Switch id="push-notifications" />
                            </div>
                             <div className="flex items-center justify-between space-x-2">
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
                </div>
            </SidebarInset>
        </>
    );
}

