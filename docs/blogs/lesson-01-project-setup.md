# 第一课：项目初始化

本课目标是创建 Agent Lab 的工程基础。完成后，我们会得到一个可运行的 Next.js 应用、基础 UI 结构、课程目录和后续开发所需的依赖。

## 本课要解决的问题

Agent 产品通常不是单个聊天页面，而是由聊天工作区、Agent 配置、知识库、工具、设置、运行时和观测系统组成。第一课不急着接入模型，而是先把工程边界搭好，让后续课程可以稳定演进。

## 主流项目/框架中的对应概念

这一课对应的是应用壳和工程基础层：

- App shell：承载导航、工作区和设置入口。
- Feature modules：按功能划分 chat、agents、tools、knowledge、evaluation。
- Server boundary：API key 和模型调用放在服务端，前端只发业务请求。
- Documentation as curriculum：每个功能分支都有对应博客，方便学习者回看决策过程。

## 资料核对

本课实现前核对了这些官方方向：

- Next.js 官方文档：App Router、TypeScript、Route Handlers 是当前推荐的全栈应用组织方式。
- shadcn/ui 官方文档：组件以源码形式进入项目，常见约定包含 `components.json`、`@/components`、`@/lib/utils`。
- OpenAI 官方文档：API key 应保留在服务端；真实模型调用会在后续课程通过服务端接口接入。
- Vercel AI SDK 官方文档：适合教学流式输出和聊天接口封装，后续课程再正式使用。

## 本课实现

本课创建了：

```txt
agent-lab/
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
    components/
      layout/
      ui/
    features/
      chat/
      agents/
      sessions/
      tools/
      knowledge/
      evaluation/
    lib/
      utils.ts
      openai/
      db/
      prompts/
  docs/
    syllabus.md
    blogs/
      lesson-01-project-setup.md
  plugins/
    calculator/
    time/
    weather/
```

首页现在是一个静态产品骨架，包含：

- 左侧导航
- 主聊天区占位
- 当前课程进度
- 后续能力地图

这不是最终 UI，只是为了让第一课有一个清晰、可运行的起点。

## 关键代码

`src/app/page.tsx` 负责当前的静态产品骨架。

`src/app/globals.css` 定义了基础设计变量，后续 shadcn/ui 组件和自定义组件会复用这些颜色。

`src/lib/utils.ts` 提供 `cn` 函数，用于组合 Tailwind class，是 shadcn/ui 常见的基础工具。

## 工程化扩展方向

真实 Agent 产品后续通常会继续补齐：

- 鉴权和用户系统
- 数据库 schema 与迁移
- 模型供应商抽象
- 工具权限控制
- 运行时 trace
- 评测数据集
- 部署环境变量管理

这些内容不会一次性塞进第一课，而是按课程逐步加入。

## 常见误区

- 一开始就接入模型，结果 UI、状态和服务端边界都混在一起。
- 把 API key 放在浏览器端。
- 所有代码都写在一个页面文件里，后续很难拆分 Agent、工具和知识库。
- 教学项目只追求“能跑”，没有留下清晰的学习路径。

## 课后练习

1. 修改首页里的导航文案，加入一个你认为 Agent 产品需要的模块。
2. 在 `features/` 下新增一个空目录，写下它未来负责的职责。
3. 阅读 `docs/syllabus.md`，标记你最想学习的三节课。

## 延伸阅读

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui Docs](https://ui.shadcn.com/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Vercel AI SDK Docs](https://ai-sdk.dev/docs)
