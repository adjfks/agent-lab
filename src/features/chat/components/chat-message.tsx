import type { ChatMessage as ChatMessageType } from "@/features/chat/types";

type ChatMessageProps = {
  message: ChatMessageType;
};

const roleLabel: Record<ChatMessageType["role"], string> = {
  assistant: "Assistant",
  system: "System",
  user: "You",
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <article
      className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
      aria-label={`${roleLabel[message.role]} message`}
    >
      {!isUser && (
        <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold">
          AI
        </div>
      )}
      <div className={`max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
        <div className="mb-1 text-xs text-muted-foreground">{roleLabel[message.role]}</div>
        <div
          className={`rounded-lg px-4 py-3 text-sm leading-6 ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-muted text-foreground"
          }`}
        >
          {message.content}
        </div>
      </div>
    </article>
  );
}
