# 翻斗花园胡图图 · AI 个人主页

> **探索 AI 的能力与边界。** 一个用一页讲清「我在做什么、做成了什么」的轻量个人主页：简短介绍、AI 项目与成果、航线数据工具、联系方式，没有冗长履历。

[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-222222?logo=github&logoColor=white)](https://chimu2862.github.io/)

🌐 **在线主页：** https://chimu2862.github.io/ 　·　📦 **源码仓库：** https://github.com/chimu2862/chimu2862.github.io

---

![主页首屏预览](docs/preview.png)

## 页面内容

| 区块 | 组件 | 说明 |
| --- | --- | --- |
| 导航 | `Navbar.tsx` | 锚点跳转、滚动高亮、移动端折叠菜单 |
| 首屏 | `Hero.tsx` | 昵称、一句话定位、4 组量化成果 |
| 关于我 | `About.tsx` | 简短自我介绍 |
| AI 项目与成果 | `Projects.tsx` | 3 个 AI 项目卡片与代表成果 |
| 航线数据工具 | `Aviation.tsx` | 3 款航班数据分析网页工具 |
| 联系 | `Contact.tsx` | 邮箱一键复制、GitHub 链接 |
| 页脚 | `Footer.tsx` | 版权与返回顶部 |

### AI 项目

- **高难度数学推理评测集** — 基于 Qwen3-235B 设计难度判定流程，结合专家评审与对比分析持续优化，构建经两轮专家验证的高挑战性评测集。
- **大模型可靠性与数据泄露研究** — 复现训练数据记忆相关研究，通过数据收集与提示工程验证模型风险。
- **AI 数据分析智能体** — 将自然语言需求拆解为取数、执行、检查、校验、输出的完整流程，结合 SQL 生成与多智能体协作。

### 现有成果

`60+` 评测集论文调研 · `20+` 核心文献精读 · `6 轮` 评测提示词迭代 · `3 篇` ATA 方法论文章 · `2 篇` 学术论文

### 航线与航班数据工具

- **航季航线一致性对比** — 航季间航线一致性、航班号稳定性与执行率统计，支持 Excel 导入导出（ECharts）。
- **航班波可视化分析** — 枢纽机场航班波峰谷分布与中转衔接可视化，辅助观察时刻资源利用。
- **区域航线自动分析** — 基于 Flask 的航班数据上传、航线网络指标计算与结果整理。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript 5.9 |
| 构建 | Vite 6（`@vitejs/plugin-react`） |
| 样式 | 原生 CSS，每个组件独立样式文件 |
| 部署 | GitHub Pages（`gh-pages` 分支） |

零后端、零数据库、无第三方 UI 组件库，构建产物为纯静态文件，可直接托管在任何静态服务器上。页面已做响应式适配，桌面端与 390px 手机视口均无横向溢出。

## 项目结构

```text
github-pages-site/
├── index.html              # HTML 入口与 SEO 元信息
├── src/
│   ├── main.tsx            # React 挂载入口
│   ├── App.tsx             # 页面区块组合
│   ├── data.ts             # 所有文案与数据（改这里就够了）
│   ├── index.css           # 全局样式、设计变量、响应式
│   └── components/
│       ├── Navbar.*        # 导航
│       ├── Hero.*          # 首屏
│       ├── About.*         # 关于我
│       ├── Projects.*      # AI 项目
│       ├── Aviation.*      # 航线数据工具
│       ├── Contact.*       # 联系
│       └── Footer.*        # 页脚
├── docs/preview.png        # README 首屏预览图
├── vite.config.ts          # base: './' 相对路径配置
├── package.json
└── README.md
```

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:5173 即可预览，修改源码会热更新。

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run build` | TypeScript 类型检查 + 生产构建，输出到 `dist/` |
| `npm run preview` | 本地预览构建后的 `dist/` |
| `npm run deploy` | 构建并把 `dist/` 发布到 `gh-pages` 分支 |

## 修改内容

所有文案与数据集中在 `src/data.ts`，改完重新构建即可，通常无需改动组件：

| 字段 | 对应内容 |
| --- | --- |
| `profile` | 昵称、头衔、简介、头像、GitHub、公开邮箱 |
| `stats` | 首屏 4 组量化成果（数值 / 标签 / 补充说明） |
| `projects` | AI 项目：标题、副标题、描述、标签、分类、成果指标 |
| `aviationProjects` | 航线数据工具：标题、英文名、描述、标签 |
| `contactInfo` | 联系区展示的邮箱与 GitHub 链接 |

> 页面使用昵称，未包含真实姓名与手机号。如需调整公开信息，请在 `profile` 与 `contactInfo` 中同步修改。

## 部署到 GitHub Pages

本仓库是用户主页仓库（`chimu2862.github.io`），`vite.config.ts` 中 `base: './'` 使用相对路径，保证静态资源在 Pages 下正确加载。

```bash
npm run deploy
```

该命令会先执行 `npm run build`，再由 `gh-pages` 将 `dist/` 推送到 `gh-pages` 分支。首次部署需在仓库 **Settings → Pages** 中将来源设为 `gh-pages` 分支的 `/ (root)`；之后每次执行 `npm run deploy` 即完成更新，通常一分钟内生效。

源码保存在 `main` 分支，静态产物保存在 `gh-pages` 分支，两者互不干扰；修改 README 或源码后只需推送 `main`，无需重新部署网页。

## 联系

- 📮 邮箱：3088705150@qq.com
- 🐙 GitHub：https://github.com/chimu2862

---

Made with React + Vite · Hosted on GitHub Pages
