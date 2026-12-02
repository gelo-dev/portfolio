import { ArrowUpRight, Code2, Layers3, Mail } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { personal } from '../data/personal'
import { skills } from '../data/skills'
import { experience } from '../data/experience'

const skillIcons = [Code2, Layers3, Mail]

export function Profile() {
  return (
    <>
      <section id="about" tabIndex={-1} className="shell section profile-split" aria-labelledby="about-title">
        <Reveal>
          <p className="eyebrow section-label"><span /> About</p>
          <h2 id="about-title">Design meets <em>code.</em></h2>
        </Reveal>
        <Reveal className="profile-copy">
          <p>{personal.about}</p>
          <a className="text-link" href={personal.resume}>View résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
        </Reveal>
      </section>
      <section className="shell section" aria-labelledby="skills-title">
        <Reveal>
          <p className="eyebrow section-label"><span /> Skills</p>
          <h2 id="skills-title">What I do<span className="accent">.</span></h2>
        </Reveal>
        <div className="skills-grid">
          {skills.map(({ title, tools }, index) => {
            const Icon = skillIcons[index]
            return (
              <Reveal key={title} className="skill-card" delay={index * 0.065}>
                {Icon && <Icon aria-hidden="true" />}
                <h3>{title}</h3>
                <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              </Reveal>
            )
          })}
        </div>
      </section>
      <section className="shell section profile-split" aria-labelledby="experience-title">
        <Reveal>
          <p className="eyebrow section-label"><span /> Background</p>
          <h2 id="experience-title">Experience<span className="accent">.</span></h2>
        </Reveal>
        <div className="experience">
          {experience.map(({ role, context, period, description }) => (
            <Reveal key={role} className="experience-row">
              <p className="eyebrow">{context}{period && ` · ${period}`}</p>
              <h3>{role}</h3><p>{description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
