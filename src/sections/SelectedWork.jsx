import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { featuredProjectSlugs, projects } from '../data/projects'

const featuredProjects = featuredProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean)

export function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className="shell section work" aria-labelledby="work-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow section-label"><span /> Portfolio</p>
          <h2 id="work-title">Selected work<span className="accent">.</span></h2>
        </div>
        <Link className="button button-outline" to="/projects">All projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </Reveal>
      <div className="project-grid selected-grid">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.065}><ProjectCard project={project} index={index} /></Reveal>
        ))}
      </div>
    </section>
  )
}
