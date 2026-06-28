const messages = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "The shell is now split into reusable regions. Chat logic arrives in the next lesson.",
  },
  {
    id: "user-next",
    role: "user",
    content: "Great. Keep the layout stable while we add real chat components.",
  },
];

export function ChatWorkspace() {
  return (
    <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-panel">
      <div className="border-b border-border px-5 py-4">
        <div className="text-sm font-medium">Default session</div>
        <div className="text-xs text-muted-foreground">
          This region will own messages, composer state, streaming, and cancel behavior.
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-3 p-5">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[78%] rounded-lg px-4 py-3 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-primary text-primary-foreground"
                : "border border-border bg-muted text-foreground"
            }`}
          >
            {message.content}
          </div>
        ))}
      </div>

      <div className="border-t border-border p-4">
        <div className="flex min-h-11 items-center rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground">
          Composer placeholder for lesson 03
        </div>
      </div>
    </section>
  );
}
