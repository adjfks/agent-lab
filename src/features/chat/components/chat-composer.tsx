"use client";

import { SendHorizonal } from "lucide-react";
import { FormEvent } from "react";
import { useChatStore } from "@/features/chat/store/chat-store";

export function ChatComposer() {
  const input = useChatStore((state) => state.input);
  const isGenerating = useChatStore((state) => state.isGenerating);
  const setInput = useChatStore((state) => state.setInput);
  const sendMessage = useChatStore((state) => state.sendMessage);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <form className="border-t border-border p-4" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="chat-composer">
        Message
      </label>
      <div className="flex items-end gap-2 rounded-lg border border-border bg-background p-2">
        <textarea
          id="chat-composer"
          className="min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
          placeholder="Ask the agent anything..."
          rows={1}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          disabled={isGenerating}
        />
        <button
          className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          type="submit"
          aria-label="Send message"
          disabled={!input.trim() || isGenerating}
        >
          <SendHorizonal size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
