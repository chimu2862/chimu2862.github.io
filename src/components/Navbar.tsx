import { useEffect, useState } from 'react'
import { profile } from '../data'
import './Navbar.css'

const navItems = [
  { label: '关于', href: '#about', id: 'about' },
  { label: 'AI 项目', href: '#projects', id: 'projects' },
  { label: '航线工具', href: '#aviation', id: 'aviation' },
  { label: '联系', href: '#contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = ['home', ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="主导航">
        <a href="#home" className="navbar-logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">{profile.monogram}</span>
          <span className="logo-text">
            {profile.name}
            <small>PORTFOLIO</small>
          </span>
        </a>

        <button
          className={`navbar-toggle ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          aria-controls="navbar-menu"
        >
          <span />
          <span />
        </button>

        <div id="navbar-menu" className={`navbar-menu ${open ? 'open' : ''}`}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={active === item.id ? 'active' : ''}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="navbar-github"
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
