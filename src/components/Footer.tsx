import { profile } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-brand">
          <span>{profile.monogram}</span>
          {profile.name} · 个人作品集
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & curiosity.</p>
        <a href="#home" className="back-to-top">
          回到顶部 <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
