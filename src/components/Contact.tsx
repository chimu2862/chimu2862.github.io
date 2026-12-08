import { useState } from 'react'
import { contactInfo, profile } from '../data'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contactInfo.email}`
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-card">
          <div className="contact-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="contact-content">
            <span className="section-kicker">03 / LET'S CONNECT</span>
            <h2>对 AI 也充满好奇？<br />一起聊聊。</h2>
            <p>欢迎交流大模型评测、AI Agent、研究合作，或任何有趣的新想法。</p>
            <div className="contact-actions">
              <a className="btn contact-primary" href={`mailto:${contactInfo.email}`}>
                给我发邮件 <span aria-hidden="true">↗</span>
              </a>
              <button className="btn contact-secondary" type="button" onClick={copyEmail}>
                {copied ? '邮箱已复制' : '复制邮箱'}
              </button>
            </div>
            <button className="contact-email" type="button" onClick={copyEmail}>
              {contactInfo.email}
            </button>
          </div>

          <a
            className="contact-github"
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
          >
            <span>GITHUB PROFILE</span>
            <strong>@{profile.githubUsername}</strong>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </div>
    </section>
  )
}
