# 第六课：OpenAI API

本课目标是接入真实 OpenAI API，但保持正确的服务端边界：浏览器不直接持有 API key，前端只请求我们自己的 `/api/chat`。

## 本课要解决的问题

从 Mock Runtime 走向真实模型调用时，最重要的不是“能不能收到回复”，而是边界是否正确。API key 必须留在服务端，前端只传业务输入。这样后续才能加入鉴权、审计、限流、模型供应商切换和 tracing。

## 主流项目/框架中的对应概念

- Server boundary：模型 SDK 只在服务端运行。
- Model provider：当前只接 OpenAI，后续可以抽象多供应商。
- API route：前端调用自己的后端接口，而不是直接调用模型供应商。
- Graceful fallback：教学项目在没有 API key 时仍能通过 mock runtime 运行。

## 资料核对

本课实现前核对了这些方向：

- OpenAI 官方文档：新项目可使用 Responses API，服务端通过 API key 调用模型。
- OpenAI JavaScript SDK：Node/TypeScript 环境下使用 `openai` 包。
- Next.js 官方文档：App Router 中使用 `app/api/chat/route.ts` 定义 Route Handler。
- 环境变量实践：敏感 key 不应暴露给浏览器端。

## Agent Lab 的简化实现方案

新增：

```txt
.env.example
src/lib/openai/client.ts
src/app/api/chat/route.ts
src/features/agents/runtime/api-agent-runtime.ts
```

`.env.example`：

```txt
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

调用链路：

```txt
ChatComposer
  -> useChatStore.sendMessage
    -> runApiAgent
      -> POST /api/chat
        -> OpenAI Responses API
```

如果没有配置 `OPENAI_API_KEY`，服务端会返回提示，客户端回退到第五课的 mock runtime，保证教学项目仍可运行。

## 关键代码讲解

`createOpenAIClient` 只在服务端读取 `process.env.OPENAI_API_KEY`。

`POST /api/chat` 负责校验输入、创建模型请求，并返回统一 JSON：

```ts
{
  content: string;
  source: "openai" | "missing-api-key";
}
```

`runApiAgent` 是客户端 runtime 适配器。它不知道 OpenAI SDK 的细节，只知道请求 `/api/chat` 并拿到 assistant 内容。

## 工程化扩展方向

- 增加 streaming route，让回复逐 token 显示。
- 抽象 provider interface，支持多模型供应商。
- 增加请求限流、鉴权和错误类型。
- 把 prompt 构造从 route 中拆出。
- 记录每次模型调用的 token、耗时和 traceId。

## 常见误区

- 在浏览器端直接使用 OpenAI SDK 和 API key。
- 把 route 写成只服务当前页面的临时代码，后续无法复用。
- 没有处理 API key 缺失，导致学习者第一步就无法运行。
- 直接把全部 messages 发给模型，没有上下文构造层。

## 课后练习

1. 配置 `.env.local`，设置 `OPENAI_API_KEY` 后测试真实回复。
2. 修改 `OPENAI_MODEL`，观察不同模型回复差异。
3. 给 `/api/chat` 增加 try/catch，并返回结构化错误。

## 延伸阅读

- [OpenAI API Docs](https://platform.openai.com/docs)
- [OpenAI JavaScript SDK](https://github.com/openai/openai-node)
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Vercel AI SDK](https://ai-sdk.dev/docs)
