import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label="Gelo home"><span className="brand-mark" aria-hidden="true">G</span>gelo<span className="accent">.</span></Link>
        <button type="button" className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="main-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          <NavLink end to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/projects" onClick={() => setOpen(false)}>Work</NavLink>
          <Link to="/#about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/#contact" className="nav-contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  )
}
