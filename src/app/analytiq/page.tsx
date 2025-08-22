
"use client";

import { AnalytiqPage } from "@/components/analytiq/analytiq-page";
import { RequiresAuth } from "@/components/auth/requires-auth";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Analytiq() {
  return (
    <RequiresAuth>
        <SidebarProvider defaultOpen={true}>
            <AnalytiqPage />
        </SidebarProvider>
    </RequiresAuth>
  );
}
