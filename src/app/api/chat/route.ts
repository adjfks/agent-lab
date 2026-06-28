import { NextRequest, NextResponse } from "next/server";
import { createOpenAIClient, getOpenAIModel } from "@/lib/openai/client";

type ChatRequestBody = {
  message?: string;
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as ChatRequestBody;
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  const client = createOpenAIClient();

  if (!client) {
    return NextResponse.json(
      {
        content:
          "OPENAI_API_KEY is not configured. The client can fall back to the local mock runtime.",
        source: "missing-api-key",
      },
      { status: 200 },
    );
  }

  const response = await client.responses.create({
    model: getOpenAIModel(),
    input: [
      {
        role: "system",
        content:
          "You are Agent Lab, a concise teaching assistant for learning AI agent product development.",
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return NextResponse.json({
    content: response.output_text,
    source: "openai",
  });
}
