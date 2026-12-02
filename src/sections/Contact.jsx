import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { personal } from '../data/personal'

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="shell section" aria-labelledby="contact-title">
      <Reveal className="contact">
        <div>
          <p className="eyebrow section-label"><span /> Contact</p>
          <h2 id="contact-title">Let’s make<br /> something<span>.</span></h2>
        </div>
        <a className="button button-dark" href={`mailto:${personal.email}`}>Send me an email <ArrowUpRight size={18} aria-hidden="true" /></a>
      </Reveal>
    </section>
  )
}
