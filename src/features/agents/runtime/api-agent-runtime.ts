import { runMockAgent } from "@/features/agents/runtime/mock-agent-runtime";

export type ApiAgentInput = {
  userMessage: string;
};

export type ApiAgentOutput = {
  content: string;
  source: "openai" | "mock" | "missing-api-key";
};

export async function runApiAgent(input: ApiAgentInput): Promise<ApiAgentOutput> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: input.userMessage }),
  });

  if (!response.ok) {
    const mock = await runMockAgent({ userMessage: input.userMessage });
    return { ...mock, source: "mock" };
  }

  const data = (await response.json()) as {
    content?: string;
    source?: "openai" | "missing-api-key";
  };

  if (data.source === "missing-api-key") {
    const mock = await runMockAgent({ userMessage: input.userMessage });
    return {
      content: `${mock.content}\n\nServer note: ${data.content}`,
      source: "missing-api-key",
    };
  }

  return {
    content: data.content || "The model returned an empty response.",
    source: "openai",
  };
}
