import { experience } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { container, eyebrow } from './ui'

const isMeasured = (point: string) => /\d+%/.test(point)

// The percentages in the bullets are the numbers in the Impact strip. Each is marked and
// gets an anchor, so the strip can link to the bullet it comes from.
function withMetrics(text: string) {
  return text.split(/(\d+%)/).map((part, i) =>
    /^\d+%$/.test(part) ? (
      <span key={i} id={`metric-${parseInt(part, 10)}`} className="metric rounded-sm font-semibold text-accent-ink">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export function Experience() {
  return (
    <section id="experience" className="py-section">
      <div className={container}>
        <SectionHeading label="Experience" title="Where I've worked." aside="Real teams, real users." />

        <ol className="mt-12 divide-y divide-line border-t border-line">
          {experience.map((job) => {
            const results = job.points.filter(isMeasured)
            return (
              <li key={job.company} className="py-12 last:pb-0 lg:py-14">
                <Reveal>
                  <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                      <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">{job.company}</h3>
                      <p className="mt-4 text-lg font-semibold">{job.role}</p>
                      <p className="text-muted">{job.team}</p>
                      <p className={`${eyebrow} mt-4 text-muted`}>{job.period}</p>
                      <p className={`${eyebrow} mt-1 text-muted`}>{job.location}</p>
                    </div>

                    <div className="lg:col-span-8">
                      <ul className="max-w-2xl space-y-4">
                        {job.points.filter((point) => !isMeasured(point)).map((point) => (
                          <li key={point} className="flex gap-4 text-prose text-ink-soft">
                            <span aria-hidden className="mt-[0.75em] size-1 shrink-0 rounded-full bg-faint" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 border-t border-line pt-6">
                        <h4 className={`${eyebrow} text-muted`}>Results</h4>
                        <ul className={`mt-3 grid gap-x-12 gap-y-6 ${results.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
                          {results.map((point) => (
                            <li key={point} className="text-prose">
                              {withMetrics(point)}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Tech used">
                        {job.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
