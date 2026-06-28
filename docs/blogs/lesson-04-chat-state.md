# 第四课：聊天状态

本课目标是让聊天界面从静态展示变成可交互状态。我们使用 Zustand 管理输入框和消息列表，实现“输入消息 -> 点击发送 -> 追加到会话”的最小闭环。

## 本课要解决的问题

Agent 产品的交互核心是状态流：用户输入、消息追加、生成中状态、流式片段、工具调用结果和错误恢复都会改变会话状态。第四课先建立最小状态模型，为后续 Runtime 和 API 调用打基础。

## 主流项目/框架中的对应概念

- Client state：输入框、当前消息列表、发送中状态通常先在客户端维护。
- Session state：真实项目会把 messages 归属到某个 session，本课先只有默认会话。
- Action：`sendMessage` 是第一个业务动作，后续会扩展为 `runAgent`、`cancelRun`、`retry`。
- Controlled composer：输入值由状态驱动，便于禁用、清空和快捷键处理。

## 资料核对

本课实现前核对了这些方向：

- Zustand 官方文档：使用 `create` 定义轻量 store，适合 React 客户端状态。
- React 官方文档：textarea 可以通过 `value` 与 `onChange` 做受控输入。
- 主流聊天应用实践：发送动作通常先追加 user message，再触发 assistant 生成。

## Agent Lab 的简化实现方案

新增：

```txt
src/features/chat/store/chat-store.ts
```

Store 包含：

```ts
type ChatState = {
  input: string;
  messages: ChatMessage[];
  setInput: (input: string) => void;
  sendMessage: () => void;
};
```

`ChatWorkspace` 读取 `messages`，`ChatComposer` 读取和更新 `input`，提交表单时调用 `sendMessage`。

## 关键代码讲解

`useChatStore` 是本课的核心。它把 UI 状态集中到 feature 内部，而不是散落在多个组件里。

`sendMessage` 做三件事：

1. 读取并 trim 当前输入。
2. 空输入直接返回。
3. 生成 user message，追加到 messages，并清空输入框。

## 工程化扩展方向

- 引入 sessionId，让每个会话有独立消息。
- 增加 `isGenerating` 和 `error` 状态。
- 把 message 从纯文本升级为 parts，支持 tool call、引用和附件。
- 使用 persist 中间件保存本地会话。
- 将客户端状态与服务端数据库同步。

## 常见误区

- 在每个组件里各自维护一份消息状态。
- 发送消息后没有清空输入，导致重复发送。
- 没有处理空输入。
- 在还没定义状态模型前就接 API，后续很难处理流式和错误状态。

## 课后练习

1. 给 `sendMessage` 增加 Enter 发送、Shift+Enter 换行。
2. 在消息气泡里展示 `createdAt`。
3. 增加一个 `clearMessages` action。

## 延伸阅读

- [Zustand Docs](https://zustand.docs.pmnd.rs/getting-started/introduction)
- [React textarea](https://react.dev/reference/react-dom/components/textarea)
