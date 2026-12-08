# 翻斗花园胡图图 · AI 个人主页

一个基于 React、Vite 与 TypeScript 的轻量个人主页，主要展示大模型评测、AI Agent 项目与现有成果。

公开地址：https://chimu2862.github.io/

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

构建产物位于 `dist/`。

## 修改内容

主要文案与数据集中在 `src/data.ts`：

- `profile`：昵称、简介、GitHub 与公开邮箱
- `stats`：AI 相关量化成果
- `projects`：AI 项目、技术标签与成果
- `contactInfo`：联系方式

## 部署到 GitHub Pages

```bash
npm run deploy
```

该命令会构建项目，并将 `dist/` 发布到 `gh-pages` 分支。Pages 来源设置为 `gh-pages` 分支根目录。
