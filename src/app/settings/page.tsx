
"use client";

import React from 'react';
import { RequiresAuth } from '@/components/auth/requires-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AnalytiqPage } from '@/components/analytiq/analytiq-page';
import { SettingsPage } from '@/components/settings/settings-page';

export default function Settings() {
    return (
        <RequiresAuth>
            <SidebarProvider defaultOpen={true}>
                <SettingsPage />
            </SidebarProvider>
        </RequiresAuth>
    );
}

