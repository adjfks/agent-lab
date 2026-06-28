import { SendHorizonal } from "lucide-react";

export function ChatComposer() {
  return (
    <form className="border-t border-border p-4">
      <label className="sr-only" htmlFor="chat-composer">
        Message
      </label>
      <div className="flex items-end gap-2 rounded-lg border border-border bg-background p-2">
        <textarea
          id="chat-composer"
          className="min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
          placeholder="Ask the agent anything..."
          rows={1}
        />
        <button
          className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition hover:opacity-90"
          type="submit"
          aria-label="Send message"
        >
          <SendHorizonal size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
