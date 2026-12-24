import { education } from '../data'
import { Reveal } from './Reveal'
import { container, eyebrow } from './ui'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="pb-section">
      <Reveal className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-12`}>
        <h2 id="education-title" className="text-3xl font-bold tracking-tight lg:col-span-4">
          Education
        </h2>
        <ul className="divide-y divide-line border-y border-line lg:col-span-8">
          {education.map((item) => (
            <li key={item.school} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
              <div>
                <p className="font-display text-xl font-bold tracking-tight">{item.school}</p>
                <p className="mt-1 text-ink-soft">{item.credential}</p>
              </div>
              <p className={`${eyebrow} text-muted`}>{item.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
