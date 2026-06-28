"use client";

import { create } from "zustand";
import type { ChatMessage } from "@/features/chat/types";

type ChatState = {
  input: string;
  messages: ChatMessage[];
  setInput: (input: string) => void;
  sendMessage: () => void;
};

const initialMessages: ChatMessage[] = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "The chat UI is now connected to local state. Send a message to append it to the conversation.",
    createdAt: "2026-06-28T00:00:00.000Z",
  },
];

const createMessageId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `message-${Date.now()}`;
};

export const useChatStore = create<ChatState>((set, get) => ({
  input: "",
  messages: initialMessages,
  setInput: (input) => set({ input }),
  sendMessage: () => {
    const content = get().input.trim();

    if (!content) return;

    const message: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      input: "",
      messages: [...state.messages, message],
    }));
  },
}));
