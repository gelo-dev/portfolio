import { Link } from 'react-router'
import { usePage } from '../hooks/usePage'

export function NotFoundPage() {
  usePage('Page not found — Gelo', 'This portfolio page could not be found.')
  return (
    <section className="shell section page-section">
      <h1 className="page-title">Page not found<span className="accent">.</span></h1>
      <p className="page-intro">The address may have changed.</p>
      <Link className="button button-primary" to="/projects">Browse projects</Link>
    </section>
  )
}
