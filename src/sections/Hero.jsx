import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import orbital from '../assets/orbital.svg'
import { personal } from '../data/personal'

// Use the supplied artwork when it is present in the checkout.
const illustrations = import.meta.glob('../assets/hero-art.png', { eager: true, query: '?url', import: 'default' })
const heroArt = illustrations['../assets/hero-art.png'] ?? orbital

export function Hero() {
  const [primaryRole, secondaryRole] = personal.role.split(' & ')
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <img className="hero-watermark" src={heroArt} alt="" aria-hidden="true" />
        <p className="eyebrow hero-kicker"><span className="status-dot" /> Hello, I’m {personal.name}</p>
        <h1 id="hero-title">{primaryRole}{secondaryRole && <span>&amp; {secondaryRole}<span className="accent">.</span></span>}</h1>
        <p className="hero-tagline">{personal.tagline}</p>
        <p className="hero-intro">{personal.intro}</p>
        <div className="hero-actions flex flex-wrap items-center gap-4">
          <Link to="/#work" className="button button-primary">Explore my work <ArrowDown size={17} aria-hidden="true" /></Link>
          <a className="button button-outline" href={personal.resume}>Résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <img src={heroArt} alt="" width={heroArt === orbital ? 480 : 1440} height={heroArt === orbital ? 480 : 1715} fetchPriority="high" />
      </div>
      <div className="hero-meta eyebrow"><span><MapPin size={14} aria-hidden="true" /> Based in the {personal.location}</span><Link to="/#work">Scroll to explore <ArrowDown aria-hidden="true" size={14} /></Link></div>
    </section>
  )
}
