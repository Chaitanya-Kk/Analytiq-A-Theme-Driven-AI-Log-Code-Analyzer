
"use client";

import React from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { SettingsPage } from '@/components/settings/settings-page';

export default function Settings() {
    return (
        <SidebarProvider defaultOpen={true}>
            <SettingsPage />
        </SidebarProvider>
    );
}
