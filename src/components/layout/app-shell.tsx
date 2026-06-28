import type { ReactNode } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

type AppShellProps = {
  children: ReactNode;
  inspector: ReactNode;
};

export function AppShell({ children, inspector }: AppShellProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[264px_1fr]">
        <AppSidebar />
        <section className="flex min-h-0 flex-col">
          <AppHeader />
          <div className="grid flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_336px]">
            {children}
            {inspector}
          </div>
        </section>
      </div>
    </main>
  );
}
