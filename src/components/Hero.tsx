import { profile } from '../data'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            AI · EVALUATION · AGENTS
          </div>
          <h1 className="hero-name">
            <span className="hero-display-name">{profile.name}</span>
            <span className="hero-statement">
              探索 AI 的
              <em>能力与边界。</em>
            </span>
          </h1>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              查看 AI 项目 <span aria-hidden="true">↘</span>
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub @{profile.githubUsername} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-meta">
            <span>{profile.title}</span>
            <span>{profile.motto}</span>
          </div>
        </div>

        <aside className="hero-visual" aria-label="AI 研究概览">
          <div className="visual-header">
            <span>AI EXPLORATION LOG</span>
            <span className="visual-index">NO. 001</span>
          </div>
          <div className="visual-profile">
            <img src={profile.avatar} alt={`${profile.name}的 GitHub 头像`} />
            <div>
              <strong>{profile.name}</strong>
              <span>@{profile.githubUsername}</span>
            </div>
            <span className="visual-badge">AI</span>
          </div>

          <div className="visual-chart">
            <div className="chart-caption">
              <span>从好奇心到可用成果</span>
              <span>KEEP EXPLORING</span>
            </div>
            <svg viewBox="0 0 440 190" role="img" aria-label="研究、构建与验证的持续探索曲线">
              <defs>
                <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d7f99d" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#d7f99d" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className="chart-grid">
                <line x1="18" y1="30" x2="422" y2="30" />
                <line x1="18" y1="85" x2="422" y2="85" />
                <line x1="18" y1="140" x2="422" y2="140" />
              </g>
              <path
                className="chart-area"
                d="M18 145 C62 139, 72 112, 112 118 S174 133, 206 93 S267 41, 304 65 S369 96, 422 30 L422 168 L18 168 Z"
              />
              <path
                className="chart-line"
                d="M18 145 C62 139, 72 112, 112 118 S174 133, 206 93 S267 41, 304 65 S369 96, 422 30"
              />
              <g className="chart-points">
                <circle cx="112" cy="118" r="5" />
                <circle cx="206" cy="93" r="5" />
                <circle cx="304" cy="65" r="5" />
                <circle cx="422" cy="30" r="6" />
              </g>
            </svg>
            <div className="chart-labels">
              <span>01 / RESEARCH</span>
              <span>02 / BUILD</span>
              <span>03 / EVALUATE</span>
            </div>
          </div>

          <div className="visual-footer">
            <div>
              <span>FOCUS</span>
              <strong>LLM EVALUATION · AI AGENT</strong>
            </div>
            <div className="visual-monogram">{profile.monogram}</div>
          </div>
        </aside>
      </div>
      <a className="hero-scroll" href="#about" aria-label="向下浏览关于我">
        <span>SCROLL TO EXPLORE</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
