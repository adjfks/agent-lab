# Agent Lab

Agent Lab 是一个从 0 到 1 构建 AI Agent 产品的教学项目。

项目目标不是做一个大而全的商业系统，而是用足够小、足够清晰的代码，把市面上大多数 Agent 项目都会出现的核心概念讲透：

- Chat UI 与会话状态
- OpenAI API 与流式输出
- Agent 配置、system prompt 与上下文工程
- Tool calling 与 Agent Runtime
- 插件式工具注册
- 知识库与简化 RAG
- 多 Agent 协作
- Guardrails、Human-in-the-loop、评测与可观测性

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui 目录约定
- Zustand
- OpenAI JavaScript SDK
- Vercel AI SDK
- Drizzle ORM 与 SQLite，后续课程加入
- Vitest 与 Playwright，后续课程加入

## 分支策略

`main` 保存最终完整版本。

每一课都有一个独立分支，并从上一课继续演进：

```txt
lesson-01-project-setup
  -> lesson-02-product-shell
    -> lesson-03-chat-ui
      -> lesson-04-chat-state
```

当前已完成分支：

```txt
lesson-01-project-setup
lesson-02-product-shell
lesson-03-chat-ui
lesson-04-chat-state
lesson-05-mock-runtime
lesson-06-openai-api
```

## 文档

- [课程总纲](docs/syllabus.md)
- [第一课：项目初始化](docs/blogs/lesson-01-project-setup.md)
- [第二课：产品外壳](docs/blogs/lesson-02-product-shell.md)
- [第三课：聊天界面](docs/blogs/lesson-03-chat-ui.md)
- [第四课：聊天状态](docs/blogs/lesson-04-chat-state.md)
- [第五课：Mock Runtime](docs/blogs/lesson-05-mock-runtime.md)
- [第六课：OpenAI API](docs/blogs/lesson-06-openai-api.md)

## 本地运行

```bash
pnpm install
pnpm dev
```

默认开发地址：

```txt
http://localhost:3000
```
