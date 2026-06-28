import {
  BarChart3,
  Bot,
  Library,
  MessageSquare,
  Plug,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const primaryNav = [
  { icon: MessageSquare, label: "Chats", active: true },
  { icon: Bot, label: "Agents" },
  { icon: Library, label: "Knowledge" },
  { icon: Plug, label: "Tools" },
];

const secondaryNav = [
  { icon: ShieldCheck, label: "Guardrails" },
  { icon: BarChart3, label: "Evaluation" },
  { icon: Settings, label: "Settings" },
];

export function AppSidebar() {
  return (
    <aside className="flex min-h-0 flex-col border-b border-border bg-panel md:border-b-0 md:border-r">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles size={18} aria-hidden="true" />
        </div>
        <div>
          <div className="text-sm font-semibold">Agent Lab</div>
          <div className="text-xs text-muted-foreground">Teaching runtime</div>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto p-3 md:block md:space-y-1" aria-label="Primary">
        {primaryNav.map((item) => (
          <button
            key={item.label}
            className={`flex min-w-28 items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition md:w-full ${
              item.active
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
            aria-current={item.active ? "page" : undefined}
          >
            <item.icon size={16} aria-hidden="true" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="hidden flex-1 px-3 md:block">
        <div className="rounded-lg border border-border bg-background p-3">
          <div className="text-xs font-medium uppercase text-muted-foreground">Active agent</div>
          <div className="mt-2 text-sm font-medium">Research Assistant</div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            A placeholder profile for system prompts, tools, memory, and model settings.
          </p>
        </div>
      </div>

      <nav className="hidden border-t border-border p-3 md:block md:space-y-1" aria-label="Secondary">
        {secondaryNav.map((item) => (
          <button
            key={item.label}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition hover:bg-muted"
          >
            <item.icon size={16} aria-hidden="true" />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
