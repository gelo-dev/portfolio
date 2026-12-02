import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function WebsiteShowcase({ showcase }) {
  const [active, setActive] = useState(0)
  const viewport = useRef(null)
  const screen = showcase.screens[active]

  return (
    <section className="mb-12" aria-labelledby="website-redesign-title">
      <p className="eyebrow section-label"><span /> {showcase.eyebrow}</p>
      <h2 id="website-redesign-title">{showcase.title}</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">{showcase.description}</p>
      <ul className="mt-5 grid list-none gap-3 sm:grid-cols-3">
        {showcase.highlights.map(({ title, detail }) => (
          <li key={title} className="border border-[#2e2e2e] bg-surface p-4">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{detail}</p>
          </li>
        ))}
      </ul>
      <div className="filters mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a website screen">
        {showcase.screens.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={index === active} aria-controls="redesign-screen" onClick={() => {
            setActive(index)
            viewport.current?.scrollTo({ top: 0, behavior: 'instant' })
          }}>{title}</button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-[#2e2e2e] bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <p className="text-sm font-semibold" aria-live="polite">{screen.title}</p>
          <a className="text-link" href={screen.image} target="_blank" rel="noopener noreferrer">
            Open full screen <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div id="redesign-screen" ref={viewport} role="region" aria-label={`${screen.title} design preview`} tabIndex={0} className="max-h-[min(65vh,40rem)] overflow-y-auto bg-[#f5f0e6] focus-visible:-outline-offset-2">
          <img key={screen.image} className="block h-auto w-full motion-safe:animate-[redesign-reveal_180ms_ease-out]" src={screen.image} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">Select a screen above and scroll inside the preview. The previews are exported Figma screens.</p>
    </section>
  )
}
