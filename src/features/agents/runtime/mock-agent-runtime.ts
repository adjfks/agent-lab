export type MockAgentInput = {
  userMessage: string;
};

export type MockAgentOutput = {
  content: string;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function runMockAgent(input: MockAgentInput): Promise<MockAgentOutput> {
  await delay(500);

  return {
    content: [
      "Mock runtime received your message.",
      `User intent draft: ${input.userMessage}`,
      "Next lesson will replace this local simulation with a server-side model call.",
    ].join("\n\n"),
  };
}
