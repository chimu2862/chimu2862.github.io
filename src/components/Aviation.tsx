import { aviationProjects } from '../data'
import './Aviation.css'

const routePaths = [
  'M24 88 C80 82, 92 42, 142 51 S226 95, 278 58 S320 35, 346 33',
  'M22 69 C69 23, 109 105, 160 66 S240 16, 284 63 S323 98, 348 72',
  'M25 42 C78 45, 96 91, 150 84 S229 27, 281 58 S323 84, 347 56',
]

export default function Aviation() {
  return (
    <section id="aviation" className="aviation-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">03 / AVIATION DATA</span>
          <span className="section-note">把重复分析变成可交互的工具</span>
        </div>

        <div className="aviation-intro">
          <h2>航线与航班数据工具</h2>
          <p>
            从航班计划到航线网络，我曾把许多重复的表格分析做成可交互网页，让复杂的航班数据更容易被理解和讨论。
          </p>
        </div>

        <div className="aviation-grid">
          {aviationProjects.map((project, index) => (
            <article className="aviation-card" key={project.title}>
              <div className="aviation-visual">
                <span className="aviation-index">0{index + 1}</span>
                <span className="aviation-code">{project.english}</span>
                <svg viewBox="0 0 370 120" aria-hidden="true">
                  <path className="aviation-route-shadow" d={routePaths[index]} />
                  <path className="aviation-route" d={routePaths[index]} />
                  <circle cx="24" cy={index === 1 ? '69' : index === 2 ? '42' : '88'} r="4" />
                  <circle cx="347" cy={index === 1 ? '72' : index === 2 ? '56' : '33'} r="5" />
                </svg>
              </div>
              <div className="aviation-card-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="aviation-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="aviation-note">
          部分工具基于内部业务数据，此处仅展示设计与分析能力。
        </p>
      </div>
    </section>
  )
}
