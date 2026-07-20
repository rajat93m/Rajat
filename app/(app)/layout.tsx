import { Sidebar } from "@/components/layout/sidebar";
import { Topbar, MobileNav } from "@/components/layout/topbar";
import { CommandPalette } from "@/components/command-palette";
import { QuickAddButton, QuickAddModal } from "@/components/quick-add";
import { TaskDrawer } from "@/components/task-drawer";
import { OutlookProvider } from "@/components/integrations/outlook";
import { LoginGate } from "@/components/auth/login-gate";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OutlookProvider>
      <LoginGate>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="no-scrollbar flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-[1400px] px-4 py-5 md:px-6 md:py-6">
              {children}
            </div>
          </main>
        </div>

        {/* Global overlays */}
        <MobileNav />
        <CommandPalette />
        <QuickAddButton />
        <QuickAddModal />
        <TaskDrawer />
      </div>
      </LoginGate>
    </OutlookProvider>
  );
}
