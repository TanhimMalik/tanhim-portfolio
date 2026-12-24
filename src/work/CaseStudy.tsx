import type { PropsWithChildren, ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { Nav } from '../components/Nav'
import { ProjectLinks, TechList } from '../components/ProjectLinks'
import { container, eyebrow, textLink, underline } from '../components/ui'
import { profile, type Project } from '../data'

type CaseStudyProps = PropsWithChildren<{ project: Project; next: Project; hero: ReactNode }>

export function CaseStudy({ project, next, hero, children }: CaseStudyProps) {
  return (
    <>
      <Nav caseStudy />
      <main id="main" className="pt-28 sm:pt-32">
        <div className={container}>
          <a href="/#work" className={`${textLink} text-sm font-semibold`}>
            <ArrowLeft weight="bold" className="size-3.5" aria-hidden />
            <span className={underline}>All projects</span>
          </a>

          <header className="mt-8 grid gap-5 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h1 className="text-headline">{project.name}</h1>
              <p className={`${eyebrow} mt-4 text-accent-ink`}>
                Case study{project.status && `, ${project.status.toLowerCase()}`}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-2xl text-prose text-ink-soft">{project.description}</p>
              <ProjectLinks project={project} onCaseStudy />
              <TechList project={project} />
            </div>
          </header>

          <div className="mt-12">{hero}</div>
          <div className="mt-12 lg:mt-16">{children}</div>
        </div>
      </main>

      <footer className={`${container} pb-10`}>
        <a href={next.caseStudy} className="group block border-y border-line py-10 lg:py-14">
          <span className="text-muted">Next case study</span>
          <span className="mt-2 flex items-center justify-between gap-6 font-display text-title transition-colors group-hover:text-accent-ink">
            {next.name}
            <ArrowRight
              weight="bold"
              aria-hidden
              className="size-8 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
            />
          </span>
        </a>
        <div className="mt-8 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <a href={`mailto:${profile.email}`} className={textLink}>
              <span className={underline}>Email</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className={textLink}>
              <span className={underline}>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={textLink}>
              <span className={underline}>LinkedIn</span>
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}

// The title sits beside the text. `wide` puts it on top, for diagrams and demos that need the room.
export function Section({ title, wide = false, children }: PropsWithChildren<{ title: string; wide?: boolean }>) {
  return (
    <section className="grid gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <h2 className={`text-3xl font-bold tracking-tight ${wide ? 'lg:col-span-12' : 'lg:col-span-4'}`}>{title}</h2>
      <div className={`min-w-0 space-y-5 text-prose text-ink-soft ${wide ? 'lg:col-span-12' : 'lg:col-span-8'}`}>{children}</div>
    </section>
  )
}

export function Points({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-semibold text-ink">{item.title}</dt>
          <dd>{item.body}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-[0.75em] size-1 shrink-0 rounded-full bg-faint" />
          {item}
        </li>
      ))}
    </ul>
  )
}

type FlowItem = { title: string; body: string }

// Steps run left to right on wide screens and top to bottom on small ones. A step can hold several parts.
export function Flow({ label, steps }: { label: string; steps: FlowItem[][] }) {
  return (
    <ol aria-label={label} className="flex flex-col gap-3 lg:flex-row lg:items-center">
      {steps.map((items, i) => (
        <li key={items[0].title} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
          {i > 0 && (
            <>
              <ArrowDown aria-hidden className="size-5 shrink-0 text-accent-ink lg:hidden" />
              <ArrowRight aria-hidden className="hidden size-5 shrink-0 text-accent-ink lg:block" />
            </>
          )}
          <div className="w-full space-y-3">
            {items.map((item) => (
              <div key={item.title} className="rounded-panel border border-line bg-surface px-4 py-3.5">
                <p className="text-base font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}
