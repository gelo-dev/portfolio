import { useSearchParams } from 'react-router'
import { ProjectCard } from '../components/ProjectCard'
import { categories, projects } from '../data/projects'
import { usePage } from '../hooks/usePage'

export function ProjectsPage() {
  usePage('Projects — Gelo', 'Explore portfolio work and concepts across web development, graphic design, and email marketing.')
  const [params, setParams] = useSearchParams()
  const category = params.get('category')
  const active = categories.includes(category) ? category : 'All'
  const visible = active === 'All'
    ? projects
    : projects.filter((project) => project.category === active || project.additionalCategories?.includes(active))

  return (
    <section className="shell section page-section">
      <p className="eyebrow section-label"><span /> Portfolio</p>
      <h1 className="page-title">All projects<span className="accent">.</span></h1>
      <p className="page-intro">Portfolio work and concepts across web development, graphic design, and email marketing.</p>
      <div className="filters flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {['All', ...categories].map((option) => (
          <button type="button" key={option} aria-pressed={active === option} onClick={() => {
            setParams(option === 'All' ? {} : { category: option }, { preventScrollReset: true })
          }}>{option}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
      <div className="project-grid archive-grid">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}
      </div>
    </section>
  )
}
