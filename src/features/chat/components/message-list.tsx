import { ChatMessage } from "@/features/chat/components/chat-message";
import type { ChatMessage as ChatMessageType } from "@/features/chat/types";

type MessageListProps = {
  messages: ChatMessageType[];
  isGenerating?: boolean;
};

export function MessageList({ messages, isGenerating = false }: MessageListProps) {
  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5" role="log" aria-live="polite">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {isGenerating && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-primary" />
          Mock runtime is thinking...
        </div>
      )}
    </div>
  );
}
