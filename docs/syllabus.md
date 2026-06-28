# Agent Lab 课程总纲

本课程面向已经会 React / TypeScript，但不了解 Agent 工程的学习者。学完后，目标是能读懂并参与大多数 Agent 产品的核心模块开发。

每一课都要求在实现前核对当前官方资料和主流生态做法，博客中记录关键参考来源。课程文档避免围绕单一产品展开，而是总结成熟 Agent 系统中的共性设计。

## 课程结构

| 课次 | 分支 | 主题 | 核心知识点 | 本课产出 |
| --- | --- | --- | --- | --- |
| 01 | `lesson-01-project-setup` | 项目初始化 | Next.js App Router、TypeScript、Tailwind、项目结构 | 可运行的应用骨架 |
| 02 | `lesson-02-product-shell` | 产品外壳 | App Shell、导航 landmark、工作区、Inspector | 可复用布局组件 |
| 03 | `lesson-03-chat-ui` | 聊天界面 | message role、输入区、消息气泡、空状态 | 静态 Chat UI |
| 04 | `lesson-04-chat-state` | 聊天状态 | Zustand、session、message、pending state | 本地可交互聊天 |
| 05 | `lesson-05-mock-runtime` | Mock Runtime | Agent 输入输出协议、模拟流式响应 | 不依赖 API 的演示 Agent |
| 06 | `lesson-06-openai-api` | OpenAI API | server-only API key、Route Handler、模型调用 | `/api/chat` |
| 07 | `lesson-07-streaming` | 流式输出 | streaming、SSE、增量渲染、取消生成 | 流式聊天体验 |
| 08 | `lesson-08-agent-config` | Agent 配置 | instructions、model、temperature、profile | 可编辑 Agent 设置 |
| 09 | `lesson-09-context-engineering` | 上下文工程 | system prompt、历史裁剪、上下文窗口、摘要 | 上下文构造器 |
| 10 | `lesson-10-session-management` | 会话管理 | 多会话、命名、删除、归档 | 会话侧边栏 |
| 11 | `lesson-11-persistence` | 持久化 | localStorage、IndexedDB、迁移思路 | 本地保存会话 |
| 12 | `lesson-12-database` | 数据库层 | Drizzle、SQLite、schema、repository | 服务端数据模型 |
| 13 | `lesson-13-structured-output` | 结构化输出 | JSON schema、schema validation、可控生成 | 结构化任务结果 |
| 14 | `lesson-14-tool-calling` | 工具调用 | function calling、tool schema、tool result | calculator/time 工具 |
| 15 | `lesson-15-agent-runtime` | Agent Runtime | run loop、tool iteration、stop condition | 简化 Agent 执行器 |
| 16 | `lesson-16-plugin-system` | 插件系统 | manifest、tool registry、权限边界 | 可注册工具插件 |
| 17 | `lesson-17-knowledge-base` | 知识库 | 文件上传、chunk、metadata | 文档知识库 |
| 18 | `lesson-18-simple-rag` | 简化 RAG | embedding 替代方案、检索、上下文注入 | 本地文本检索增强 |
| 19 | `lesson-19-memory` | Memory | 短期记忆、长期记忆、用户偏好 | 记忆写入与读取 |
| 20 | `lesson-20-workflow-graph` | Workflow / Graph | node、edge、state、conditional route | 可视化前的图执行模型 |
| 21 | `lesson-21-multi-agent` | 多 Agent | handoff、agents-as-tools、角色分工 | Planner/Researcher/Writer |
| 22 | `lesson-22-human-in-the-loop` | 人类介入 | approval、pause/resume、危险操作确认 | 工具调用审批 |
| 23 | `lesson-23-guardrails` | Guardrails | 输入校验、输出校验、拒答策略 | 基础安全护栏 |
| 24 | `lesson-24-evaluation` | 评测 | dataset、expected output、LLM-as-judge、回归测试 | Agent 评测面板 |
| 25 | `lesson-25-observability` | 可观测性 | trace、span、token、latency、tool timeline | 调试追踪页 |
| 26 | `lesson-26-production-polish` | 产品化完善 | 错误处理、移动端、部署、环境变量 | 可部署完整版本 |

## 每篇博客模板

1. 本课目标
2. 本课要解决的 Agent 产品问题
3. 主流项目/框架中的对应概念
4. 官方资料与生态资料核对
5. Agent Lab 的简化实现方案
6. 关键代码讲解
7. 工程化扩展方向
8. 常见误区
9. 课后练习
10. 延伸阅读
