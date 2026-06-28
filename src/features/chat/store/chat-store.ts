"use client";

import { create } from "zustand";
import { runMockAgent } from "@/features/agents/runtime/mock-agent-runtime";
import type { ChatMessage } from "@/features/chat/types";

type ChatState = {
  input: string;
  isGenerating: boolean;
  messages: ChatMessage[];
  setInput: (input: string) => void;
  sendMessage: () => Promise<void>;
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
  isGenerating: false,
  messages: initialMessages,
  setInput: (input) => set({ input }),
  sendMessage: async () => {
    const content = get().input.trim();

    if (!content || get().isGenerating) return;

    const message: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      input: "",
      isGenerating: true,
      messages: [...state.messages, message],
    }));

    try {
      const result = await runMockAgent({ userMessage: content });
      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: result.content,
        createdAt: new Date().toISOString(),
      };

      set((state) => ({
        isGenerating: false,
        messages: [...state.messages, assistantMessage],
      }));
    } catch {
      const errorMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: "The mock runtime failed. Try again after checking the local runtime code.",
        createdAt: new Date().toISOString(),
      };

      set((state) => ({
        isGenerating: false,
        messages: [...state.messages, errorMessage],
      }));
    }
  },
}));
