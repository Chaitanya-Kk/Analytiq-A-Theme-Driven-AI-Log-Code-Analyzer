import { AnalytiqPage } from "@/components/analytiq/analytiq-page";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <SidebarProvider>
      <AnalytiqPage />
    </SidebarProvider>
  );
}
