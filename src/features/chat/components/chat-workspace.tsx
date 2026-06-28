import { ChatComposer } from "@/features/chat/components/chat-composer";
import { MessageList } from "@/features/chat/components/message-list";
import type { ChatMessage } from "@/features/chat/types";

const messages = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "The shell is now split into reusable regions. Chat logic arrives in the next lesson.",
    createdAt: "2026-06-28T00:00:00.000Z",
  },
  {
    id: "user-next",
    role: "user",
    content: "Great. Keep the layout stable while we add real chat components.",
    createdAt: "2026-06-28T00:01:00.000Z",
  },
] satisfies ChatMessage[];

export function ChatWorkspace() {
  return (
    <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-panel">
      <div className="border-b border-border px-5 py-4">
        <div className="text-sm font-medium">Default session</div>
        <div className="text-xs text-muted-foreground">
          This region will own messages, composer state, streaming, and cancel behavior.
        </div>
      </div>

      <MessageList messages={messages} />
      <ChatComposer />
    </section>
  );
}
