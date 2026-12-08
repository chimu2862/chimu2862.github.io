import { profile, projects } from '../data'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading section-heading-dark">
          <span className="section-kicker">02 / AI PROJECTS</span>
          <span className="section-note">研究、实验与可用工具</span>
        </div>

        <div className="projects-intro">
          <div>
            <h2>AI 项目与成果</h2>
            <p>关注大模型能力如何被理解、验证，并转化为真正可用的工具。</p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-topline">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>AI PROJECT</span>
              </div>
              <div className="project-category">{project.category}</div>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>
              <div className="project-result">
                <strong>{project.metric}</strong>
                <span>{project.metricLabel}</span>
              </div>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <span>持续学习，持续构建。</span>
          <a href={profile.social.github} target="_blank" rel="noreferrer">
            在 GitHub 上找到我 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
