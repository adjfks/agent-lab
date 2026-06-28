# 第五课：Mock Runtime

本课目标是在不调用真实模型的情况下，引入一个本地 Mock Runtime。用户发送消息后，系统会先追加 user message，再异步生成 assistant message。

## 本课要解决的问题

Agent 产品不能把“点击发送”和“模型调用”混成一团。真实 Agent Runtime 需要处理上下文构造、模型调用、工具调用、错误、取消和追踪。第五课先用 mock 版本建立运行时边界。

## 主流项目/框架中的对应概念

- Runtime：负责执行 Agent，而不是负责渲染 UI。
- Run：一次用户输入触发的一轮执行。
- Pending state：执行过程中 UI 需要禁用输入或展示生成中状态。
- Deterministic mock：教学、测试和无 API key 场景下常用的可预测替身。

## 资料核对

本课实现前核对了这些方向：

- 主流 Agent 框架通常把 Agent 执行和 UI 状态分离。
- 前端应用中异步 action 需要显式处理 pending 和 error。
- 测试友好的 Agent 项目通常提供 mock model 或 fake runtime，避免每次开发都依赖真实 API。

## Agent Lab 的简化实现方案

新增：

```txt
src/features/agents/runtime/mock-agent-runtime.ts
```

`runMockAgent` 接收用户消息，延迟 500ms 后返回一个固定格式的 assistant 回复。

Store 新增：

```ts
isGenerating: boolean;
sendMessage: () => Promise<void>;
```

发送流程变成：

1. 校验输入。
2. 追加 user message。
3. 设置 `isGenerating = true`。
4. 调用 mock runtime。
5. 追加 assistant message。
6. 设置 `isGenerating = false`。

## 关键代码讲解

Mock Runtime 的价值不是“假装 AI”，而是建立边界：UI 不关心回复来自本地模拟、OpenAI API、工作流图还是多 Agent 系统。

`ChatComposer` 根据 `isGenerating` 禁用输入和发送按钮。

`MessageList` 在生成中显示状态提示，让用户知道系统正在执行。

## 工程化扩展方向

- 把 runtime output 改成事件流，支持 token streaming。
- 增加 `cancelRun`。
- 把错误类型化，比如 model error、tool error、network error。
- 给每次 run 生成 traceId。
- 支持 mock tool call，提前演示工具调用 UI。

## 常见误区

- UI 直接调用模型 SDK，导致 API key 泄露和状态混乱。
- 没有 pending 状态，用户可以连续触发多次运行。
- mock 写得太随意，无法表达真实 runtime 的输入输出协议。

## 课后练习

1. 修改 mock 回复，让它根据用户输入长度给出不同提示。
2. 增加 `runId` 字段并显示在 Inspector 中。
3. 给 mock runtime 增加一个可控失败分支。

## 延伸阅读

- [OpenAI Agents SDK Concepts](https://openai.github.io/openai-agents-js/guides/agents/)
- [LangGraph Concepts](https://langchain-ai.github.io/langgraph/concepts/)
- [Zustand Async Actions](https://zustand.docs.pmnd.rs/guides/updating-state)
