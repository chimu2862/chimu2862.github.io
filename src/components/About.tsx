import { stats } from '../data'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">01 / ABOUT</span>
          <span className="section-note">热爱观察 · 积极行动 · 终身探索</span>
        </div>

        <div className="about-grid about-grid-simple">
          <h2>对 AI 保持好奇，<br />也认真验证每一个想法。</h2>
          <p>
            我喜欢研究大模型如何被更准确地评测，也好奇 AI Agent 如何真正完成一项任务。从文献调研、提示词实验到工作流搭建，我希望把好奇心变成看得见、可复用的成果。
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <small>{stat.detail}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
