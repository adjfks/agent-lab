import { AppShell } from "@/components/layout/app-shell";
import { AgentInspector } from "@/features/agents/components/agent-inspector";
import { ChatWorkspace } from "@/features/chat/components/chat-workspace";

export default function Home() {
  return (
    <AppShell inspector={<AgentInspector />}>
      <ChatWorkspace />
    </AppShell>
  );
}
