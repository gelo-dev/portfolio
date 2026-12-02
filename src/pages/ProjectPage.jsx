import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'
import { usePage } from '../hooks/usePage'
import { WebsiteShowcase } from '../components/WebsiteShowcase'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  if (index < 0) return <NotFoundPage />
  return <ProjectCaseStudy project={projects[index]} next={projects[(index + 1) % projects.length]} />
}

function ProjectCaseStudy({ project, next }) {
  usePage(`${project.title} — Gelo`, project.description)
  const galleries = [
    {
      title: project.designGalleryTitle ?? 'Original email designs',
      previewHeight: project.designPreviewHeight ?? 560,
      files: project.designFiles,
    },
    ...(project.additionalDesignGalleries ?? []),
  ].filter((gallery) => gallery?.files?.length)
  return (
    <article className="shell section page-section case-study">
      <Link to="/projects" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <p className="eyebrow section-label"><span /> {project.category} / {project.type}{project.concept && ' · Concept'}</p>
      <h1 className="page-title">{project.title}<span className="accent">.</span></h1>
      <p className="page-intro">{project.description}</p>
      {(project.liveUrl || project.repoUrl || project.pdfUrl) && (
        <div className="case-actions flex flex-wrap gap-3">
          {project.liveUrl && (
            <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
          )}
          {project.repoUrl && (
            <a className="button button-outline" href={project.repoUrl} target="_blank" rel="noopener noreferrer">View source on GitHub<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
          )}
          {project.pdfUrl && (
            <a className="button button-outline" href={project.pdfUrl}>{project.pdfLabel ?? 'View homepage PDF'} <FileText size={17} aria-hidden="true" /></a>
          )}
        </div>
      )}
      <img className="case-image" src={project.image} alt={project.alt} width="900" height="610" fetchPriority="high" decoding="async" />
      <div className="case-grid">
        <section><h2>Brief</h2><p>{project.brief}</p></section>
        <section><h2>Approach</h2><p>{project.approach}</p></section>
        <section><h2>Deliverables</h2><ul>{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></section>
      </div>
      {project.techStack?.length > 0 && (
        <section className="mb-10" aria-labelledby="tech-stack-title">
          <h2 id="tech-stack-title">Tech stack</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {project.techStack.map(({ name, use }) => (
              <div key={name} className="border border-[#2e2e2e] bg-surface p-4">
                <dt className="font-semibold">{name}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{use}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {project.websiteShowcase && <WebsiteShowcase key={project.slug} showcase={project.websiteShowcase} />}
      {galleries.map(({ title, description, previewHeight = 560, files }, index) => (
        <section key={title} className="design-gallery mb-10" aria-labelledby={`design-files-title-${index}`}>
          <h2 id={`design-files-title-${index}`}>{title}</h2>
          {description && <p className="mt-3 max-w-3xl leading-relaxed text-muted">{description}</p>}
          <ul className="mt-5 grid list-none gap-4 sm:grid-cols-3">
            {files.map(({ title, url, preview }) => (
              <li key={title}>
                <a className="block border border-[#2e2e2e] bg-surface" href={url} target="_blank" rel="noopener noreferrer">
                  <img className="h-auto w-full" src={preview} width="420" height={previewHeight} alt="" loading="lazy" decoding="async" />
                  <span className="flex items-center justify-between gap-2 p-3 text-sm font-semibold">
                    {title} <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only"> (open original in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Link className="next-project" to={`/projects/${next.slug}`}>
        <div><p className="eyebrow">Next project</p><h2>{next.title}</h2></div><ArrowUpRight aria-hidden="true" />
      </Link>
    </article>
  )
}
