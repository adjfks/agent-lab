"use client";

import { ChatComposer } from "@/features/chat/components/chat-composer";
import { MessageList } from "@/features/chat/components/message-list";
import { useChatStore } from "@/features/chat/store/chat-store";

export function ChatWorkspace() {
  const messages = useChatStore((state) => state.messages);
  const isGenerating = useChatStore((state) => state.isGenerating);

  return (
    <section className="flex min-h-[560px] flex-col rounded-lg border border-border bg-panel">
      <div className="border-b border-border px-5 py-4">
        <div className="text-sm font-medium">Default session</div>
        <div className="text-xs text-muted-foreground">
          This region now owns local messages and composer state.
        </div>
      </div>

      <MessageList messages={messages} isGenerating={isGenerating} />
      <ChatComposer />
    </section>
  );
}
