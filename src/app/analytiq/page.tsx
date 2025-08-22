
"use client";

import { AnalytiqPage } from "@/components/analytiq/analytiq-page";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Suspense } from "react";

export default function Analytiq() {
  return (
    <SidebarProvider>
      <Suspense>
        <AnalytiqPage />
      </Suspense>
    </SidebarProvider>
  );
}
