
"use client";

import { AnalytiqPage } from "@/components/analytiq/analytiq-page";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Analytiq() {
  return (
    <SidebarProvider defaultOpen={true}>
        <AnalytiqPage />
    </SidebarProvider>
  );
}
