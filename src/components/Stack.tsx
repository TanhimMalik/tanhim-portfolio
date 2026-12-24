import { useState } from 'react'
import { experience, projects, stack } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { container } from './ui'

// Read from the tool lists of the jobs and projects, so this can't claim more than they do.
const places = [
  ...experience.map((job) => ({ name: job.company, stack: job.stack })),
  ...projects.filter((project) => project.caseStudy).map((project) => ({ name: project.name, stack: project.stack })),
]

// Entries carry versions and extras ("Next.js 16", "Postgres (Supabase)"), so match whole words.
const uses = (list: string[], tool: string) =>
  list.some((entry) => ` ${entry.replace(/[()]/g, '')} `.replace(' Postgres ', ' PostgreSQL ').includes(` ${tool} `))

export function Stack() {
  const [selected, setSelected] = useState('All')
  const place = places.find((item) => item.name === selected)
  const isLit = (tool: string) => !place || uses(place.stack, tool)
  const lit = stack.flatMap((group) => group.items).filter((item) => isLit(item.name))

  return (
    <section id="stack" className="py-section">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-4">
          <SectionHeading label="Stack" title="Tools I reach for." />

          <fieldset className="mt-8">
            <legend className="text-sm text-muted">Where I've used them</legend>
            <div className="mt-2 flex flex-wrap gap-x-6 lg:flex-col">
              {['All', ...places.map((item) => item.name)].map((name) => (
                <label
                  key={name}
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 self-start rounded-lg font-semibold text-muted transition-colors hover:text-ink has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-ink lg:min-h-9"
                >
                  <input
                    type="radio"
                    name="stack-place"
                    checked={selected === name}
                    onChange={() => setSelected(name)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className="size-2 rounded-full border border-faint transition-colors group-has-checked:border-accent group-has-checked:bg-accent"
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="sr-only">
            {place && `${place.name}: ${lit.map((item) => item.name).join(', ')}`}
          </p>
        </div>

        <Reveal className="divide-y divide-line border-y border-line lg:col-span-8 lg:self-start">
          {stack.map((group) => (
            <div key={group.group} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 lg:py-6">
              <h3 className="font-sans text-sm leading-6 text-muted">{group.group}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`flex items-center gap-2.5 transition-colors duration-200 ${isLit(item.name) ? '' : 'text-faint'}`}
                  >
                    <img
                      src={item.logo}
                      alt=""
                      width={18}
                      height={18}
                      loading="lazy"
                      className={`size-[18px] shrink-0 transition duration-200 ${item.darkLogo ? 'dark:hue-rotate-180 dark:invert' : ''} ${isLit(item.name) ? '' : 'opacity-40 grayscale'}`}
                    />
                    <span className="font-medium">{item.name}</span>
                    {item.note && (
                      <span className={`text-sm ${isLit(item.name) ? 'text-muted' : ''}`}>{item.note}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
