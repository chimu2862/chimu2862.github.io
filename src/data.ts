export interface Project {
  title: string
  subtitle: string
  description: string
  tags: string[]
  category: string
  metric: string
  metricLabel: string
}

export const profile = {
  name: '翻斗花园胡图图',
  monogram: 'HT',
  title: '大模型评测 · AI Agent · 数据分析',
  motto: '热爱观察 · 积极行动 · 终身探索',
  email: '3088705150@qq.com',
  githubUsername: 'chimu2862',
  avatar: 'https://avatars.githubusercontent.com/u/105661769?v=4',
  bio: '一名热爱观察、积极行动的终身探索者。目前主要关注大模型评测与 AI Agent，喜欢把前沿研究变成可靠、可复用的工具。',
  social: {
    github: 'https://github.com/chimu2862',
    email: 'mailto:3088705150@qq.com',
  },
}

export const stats = [
  { value: '60+', label: '评测集论文调研', detail: '精读 20+ 篇核心文献' },
  { value: '6 轮', label: '评测提示词迭代', detail: '结合专家评审持续校准' },
  { value: '3 篇', label: '评测方法论文章', detail: '发布于阿里 ATA 社区' },
  { value: '2 篇', label: '学术论文发表', detail: '围绕评测集与模型能力研究' },
]

export const projects: Project[] = [
  {
    title: '高难度数学推理评测集',
    subtitle: '阿里巴巴 · 智多星 AI',
    description:
      '针对复杂数学题难度标签不准确的问题，基于 Qwen3-235B 设计难度判定流程，结合专家评审与对比分析持续优化，并构建经两轮专家验证的高挑战性数学推理评测集。',
    tags: ['LLM Evaluation', 'Prompt Engineering', 'Qwen3-235B'],
    category: '大模型评测',
    metric: '60+ / 20+',
    metricLabel: '评测集论文调研 / 核心文献精读',
  },
  {
    title: '大模型可靠性与数据泄露研究',
    subtitle: '前沿训练算法复现',
    description:
      '围绕大模型可靠性复现数据泄露相关研究，通过数据收集与提示工程，验证部分模型存在训练数据记忆风险，并持续跟进评测集方法的改进方向。',
    tags: ['LLM Safety', 'Data Memorization', 'Research'],
    category: 'AI 研究',
    metric: '2 篇',
    metricLabel: '相关学术论文发表',
  },
  {
    title: 'AI 数据分析智能体',
    subtitle: '自然语言取数与多智能体协作',
    description:
      '探索将自然语言需求拆解为取数、执行、检查、校验与输出的完整流程，结合 SQL 自动生成和多智能体协作，让重复的数据分析任务更高效。',
    tags: ['AI Agent', 'SQL', 'Multi-agent Workflow'],
    category: 'AI Agent',
    metric: '端到端',
    metricLabel: '从需求到结果的分析工作流',
  },
]

export interface AviationProject {
  title: string
  english: string
  description: string
  tags: string[]
}

export const aviationProjects: AviationProject[] = [
  {
    title: '航季航线一致性对比',
    english: 'ROUTE CONSISTENCY',
    description:
      '面向航班计划管理的交互式分析网页，支持航季间航线一致性、航班号稳定性与执行率统计，并提供 Excel 数据导入和结果导出。',
    tags: ['ECharts', 'JavaScript', 'Excel'],
  },
  {
    title: '航班波可视化分析',
    english: 'FLIGHT BANK',
    description:
      '将枢纽机场的航班波峰谷分布与中转衔接情况可视化，辅助观察时刻资源利用和航班波结构，为时刻布局优化提供参考。',
    tags: ['数据可视化', '航班分析', '交互图表'],
  },
  {
    title: '区域航线自动分析',
    english: 'REGIONAL NETWORK',
    description:
      '基于 Flask 的区域航线分析网页，支持航班数据上传、航线网络指标计算与分析结果整理，减少重复的手工统计工作。',
    tags: ['Python', 'Flask', '航线网络'],
  },
]

export const contactInfo = {
  email: profile.email,
  github: profile.social.github,
}
