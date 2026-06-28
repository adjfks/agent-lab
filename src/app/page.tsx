import { Bot, Library, MessageSquare, Plug, Settings, Sparkles } from "lucide-react";

export default function Home() {
  const navItems = [
    { icon: MessageSquare, label: "Chats", active: true },
    { icon: Bot, label: "Agents" },
    { icon: Library, label: "Knowledge" },
    { icon: Plug, label: "Tools" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[248px_1fr]">
        <aside className="border-b border-border bg-panel md:border-b-0 md:border-r">
          <div className="flex h-16 items-center gap-3 border-b border-border px-5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold">Agent Lab</div>
              <div className="text-xs text-muted-foreground">Lesson 01</div>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto p-3 md:block md:space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex min-w-24 items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition md:w-full ${
                  item.active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <section className="flex min-h-0 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-border bg-panel px-5">
            <div>
              <h1 className="text-base font-semibold">Build an agent product from zero to one</h1>
              <p className="text-xs text-muted-foreground">
                Lesson 01 sets up the stack, project structure, and product shell.
              </p>
            </div>
          </header>

          <div className="grid flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_320px]">
            <section className="flex min-h-[520px] flex-col rounded-lg border border-border bg-panel">
              <div className="border-b border-border px-5 py-4">
                <div className="text-sm font-medium">Default chat</div>
                <div className="text-xs text-muted-foreground">
                  Later lessons will add state, streaming, tool calling, and knowledge retrieval.
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-end gap-3 p-5">
                <div className="max-w-[78%] rounded-lg border border-border bg-muted px-4 py-3 text-sm">
                  Hello, I am the teaching agent. I cannot reason yet, but the app foundation is ready.
                </div>
                <div className="ml-auto max-w-[78%] rounded-lg bg-primary px-4 py-3 text-sm text-primary-foreground">
                  In the next lesson we will turn this placeholder into real chat components.
                </div>
              </div>
              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
                  Composer placeholder for lesson 03
                </div>
              </div>
            </section>

            <aside className="space-y-4">
              <div className="rounded-lg border border-border bg-panel p-4">
                <h2 className="text-sm font-semibold">Completed in this lesson</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>Next.js App Router project</li>
                  <li>TypeScript and Tailwind CSS</li>
                  <li>shadcn/ui project conventions</li>
                  <li>Course docs and blog structure</li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-panel p-4">
                <h2 className="text-sm font-semibold">Roadmap</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Chat state, OpenAI API, streaming, tools, RAG, multi-agent workflows,
                  evaluation, and tracing will be added one lesson at a time.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
