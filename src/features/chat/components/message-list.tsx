import { ChatMessage } from "@/features/chat/components/chat-message";
import type { ChatMessage as ChatMessageType } from "@/features/chat/types";

type MessageListProps = {
  messages: ChatMessageType[];
};

export function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5" role="log" aria-live="polite">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
}
