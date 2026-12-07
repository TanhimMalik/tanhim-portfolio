import { education } from '../data'
import { Reveal } from './Reveal'
import { container, eyebrow } from './ui'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="pb-20 sm:pb-24">
      <Reveal className={container}>
        <h2 id="education-title" className={`${eyebrow} text-muted`}>
          Education
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {education.map((item) => (
            <li key={item.school} className="spotlight rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <p className="font-display text-xl font-bold tracking-tight">{item.school}</p>
              <p className="mt-1 text-ink-soft">{item.credential}</p>
              <p className={`${eyebrow} mt-5 text-muted`}>{item.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
