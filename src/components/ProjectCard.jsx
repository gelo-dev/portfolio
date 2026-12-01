import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export function ProjectCard({ project, index, eager = false }) {
  return (
    <Link className="project-card" to={`/projects/${project.slug}`}>
      <div className="project-image">
        <img src={project.image} alt={project.alt} width="900" height="610" loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="project-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-caption">
        <div>
          <p className="eyebrow">{project.category} <span> / </span> {project.type}{project.concept && ' · Concept'}</p>
          <h3>{project.title}</h3>
        </div>
        <span className="round-arrow"><ArrowUpRight aria-hidden="true" size={20} /></span>
      </div>
    </Link>
  )
}
