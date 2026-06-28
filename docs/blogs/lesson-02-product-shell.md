# 第二课：产品外壳

本课目标是把第一课写在首页里的静态骨架拆成可复用的产品外壳。完成后，应用会拥有清晰的区域划分：侧边栏、顶部栏、主工作区和右侧 Inspector。

## 本课要解决的问题

Agent 产品会不断加入聊天、Agent 配置、工具、知识库、评测、可观测性等模块。如果早期没有稳定的 App Shell，后续功能很容易堆在同一个页面里，导致状态边界和交互职责混乱。

第二课先解决信息架构问题：哪些区域是全局的，哪些区域属于当前页面，哪些区域会随着选中的 Agent 或会话变化。

## 主流项目/框架中的对应概念

- App Shell：应用级框架，通常包含导航、全局状态入口和主内容区。
- Workspace：用户完成主要任务的区域，比如聊天、工作流编辑器或评测面板。
- Inspector：展示当前对象的配置、运行状态或调试信息。
- Navigation landmark：用语义化 `nav` 和 `aria-label` 帮助可访问性工具理解导航区域。
- Feature-first modules：按业务能力拆目录，而不是按技术类型无限堆叠。

## 资料核对

本课实现前核对了这些方向：

- Next.js 官方文档：App Router 鼓励用布局和页面组合表达 UI 层级。
- shadcn/ui 官方文档：Sidebar 等复杂组件采用组合式结构，项目中保留源码和样式控制权。
- WAI-ARIA / MDN 可访问性资料：多个导航区域应使用清晰的 landmark 或 `aria-label`。
- 主流 Agent 应用形态：左侧导航 + 中央任务区 + 右侧配置/调试面板是常见的信息架构。

## Agent Lab 的简化实现方案

本课新增：

```txt
src/components/layout/
  app-shell.tsx
  app-sidebar.tsx
  app-header.tsx

src/features/chat/components/
  chat-workspace.tsx

src/features/agents/components/
  agent-inspector.tsx
```

首页 `src/app/page.tsx` 只负责组合页面：

```tsx
<AppShell inspector={<AgentInspector />}>
  <ChatWorkspace />
</AppShell>
```

这样做的好处是：

- 全局布局和具体功能解耦。
- 第三课可以专注实现 Chat UI，不需要继续改导航。
- 后续 Agent、知识库、工具、评测页面可以复用同一个 Shell。

## 关键代码讲解

`AppShell` 定义页面大框架，包含左侧侧边栏、顶部栏和内容网格。

`AppSidebar` 管理主导航与次级导航。当前只是静态按钮，后续可以接入路由、权限和未读状态。

`AppHeader` 提供当前页面标题和常用操作。`New chat` 目前还没有行为，后续会连接会话状态。

`ChatWorkspace` 是聊天工作区占位。它已经具有稳定的视觉结构：会话头部、消息区、输入区。

`AgentInspector` 是右侧配置面板占位。它未来会承载模型、工具、记忆、追踪等运行时状态。

## 工程化扩展方向

真实项目通常会继续扩展：

- 用路由驱动导航选中态。
- 在移动端把 sidebar 和 inspector 变成抽屉。
- 让 shell 读取用户工作区偏好，例如是否展开右侧面板。
- 把 Agent、Session、Knowledge 等对象的 inspector 做成可插拔面板。
- 给导航项加入权限、计数、快捷键和命令面板入口。

## 常见误区

- 把所有 UI 都放在 `page.tsx`，导致后续课程难以维护。
- 过早引入复杂路由和权限系统，反而掩盖 App Shell 的基本职责。
- 只考虑桌面布局，不给移动端留下折叠空间。
- 把说明文字当成产品 UI，真实产品里应该让结构和状态自己解释功能。

## 课后练习

1. 给 `AppSidebar` 增加一个 `Workflows` 导航项。
2. 尝试把 `AgentInspector` 中的 `Runtime map` 改成你认为更重要的四个运行时字段。
3. 思考：如果同一个 Shell 要服务聊天页、知识库页和评测页，哪些状态应该放在 Shell，哪些状态应该留在功能模块里？

## 延伸阅读

- [Next.js Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [shadcn/ui Sidebar](https://ui.shadcn.com/docs/components/sidebar)
- [MDN ARIA: navigation role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/navigation_role)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
