# 第三课：聊天界面

本课目标是把聊天工作区拆成真实的 UI 组件：消息列表、消息气泡和输入区。此时还不接状态，也不调用模型，只先把聊天产品最小可用界面搭稳。

## 本课要解决的问题

Agent 产品的入口通常是对话。对话界面看似简单，但它会承载流式输出、工具调用、上下文提示、错误状态、重新生成和中断生成等复杂行为。第三课先建立清晰组件边界，后续功能才能逐层加入。

## 主流项目/框架中的对应概念

- Message role：常见角色包括 `user`、`assistant`、`system`，后续还会扩展 tool result。
- Message list：消息流需要支持增量追加、滚动和可访问性提示。
- Composer：用户输入区域，后续会接入快捷键、附件、禁用态和发送状态。
- Chat workspace：把会话头部、消息列表和输入区组合成一个完整工作区。

## 资料核对

本课实现前核对了这些方向：

- React 官方文档：表单输入通常用受控组件管理，但本课先保持静态，下一课接入状态。
- WAI-ARIA / MDN：消息区域可使用 `role="log"` 与 `aria-live` 提示动态内容。
- 主流聊天产品实践：消息 role、消息列表、输入区是聊天应用最稳定的三层结构。

## Agent Lab 的简化实现方案

新增文件：

```txt
src/features/chat/types.ts
src/features/chat/components/chat-message.tsx
src/features/chat/components/message-list.tsx
src/features/chat/components/chat-composer.tsx
```

`ChatWorkspace` 不再直接写消息气泡，而是组合：

```tsx
<MessageList messages={messages} />
<ChatComposer />
```

## 关键代码讲解

`types.ts` 定义 `ChatMessage`，让消息结构从一开始就显式化。

`ChatMessage` 根据 `role` 决定对齐方式和视觉样式。

`MessageList` 用 `role="log"` 与 `aria-live="polite"` 表达这是动态消息区域。

`ChatComposer` 提供 textarea 和发送按钮。现在按钮还没有业务行为，第四课会接入 Zustand。

## 工程化扩展方向

- 支持 Markdown、代码块和引用来源。
- 增加 loading、error、retry、regenerate 状态。
- 支持附件、语音输入和快捷键。
- 对长消息做虚拟列表。
- 对 tool call 和 tool result 使用专门消息类型。

## 常见误区

- 把消息数组、输入状态和 UI 样式全写在一个组件里。
- 只支持 user/assistant，后续接工具调用时被迫大改类型。
- 忽略消息区域的滚动和可访问性。

## 课后练习

1. 给 assistant 消息增加一个时间显示。
2. 给 composer 增加一个禁用态样式。
3. 思考 tool result 应该是新的 role，还是 message 的一种 part。

## 延伸阅读

- [React textarea](https://react.dev/reference/react-dom/components/textarea)
- [MDN ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions)
- [MDN log role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role)
