import { PanelRight, Plus } from "lucide-react";

export function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-panel px-4 md:px-5">
      <div>
        <h1 className="text-base font-semibold">Chats</h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          Product shell for conversations, agents, tools, knowledge, and settings.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Toggle inspector"
        >
          <PanelRight size={17} aria-hidden="true" />
        </button>
        <button className="flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
          <Plus size={16} aria-hidden="true" />
          <span>New chat</span>
        </button>
      </div>
    </header>
  );
}
