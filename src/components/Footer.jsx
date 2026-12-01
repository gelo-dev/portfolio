import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { personal } from '../data/personal'

export function Footer() {
  return (
    <footer className="shell footer">
      <Link to="/" className="wordmark">gelo<span className="accent">.</span></Link>
      <p>{personal.role} · {personal.location}</p>
      <div className="footer-links">
        <a href={personal.github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={personal.linkedin}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
