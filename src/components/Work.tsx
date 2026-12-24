import type { PropsWithChildren } from 'react'
import { ArrowUpRight, GithubLogo, LockSimple, Plus } from '@phosphor-icons/react'
import { profile, projects, thisSite, type Project } from '../data'
import { Clip } from './Clip'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { ShipyardDemo } from './ShipyardDemo'
import { SoldraSale } from './SoldraSale'
import { TrackrReplay } from './TrackrReplay'
import { buttonPrimary, buttonSecondary, container, eyebrow, nudgeUpRight, textLink, underline } from './ui'

const [trackr, shipyard, soldra, storeAdmin] = projects

export function Work() {
  return (
    <section id="work" className="py-section">
      <div className={container}>
        <SectionHeading label="Selected work" title="Things I've built." />

        <Flagship>
          <Intro project={trackr} />
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="overflow-clip rounded-panel border border-line lg:col-span-7">
              <Clip project={trackr} />
            </div>
            <div className="lg:col-span-5">
              <TrackrReplay />
            </div>
          </div>
          <UnderTheHood project={trackr} />
        </Flagship>

        <Flagship>
          <Intro project={shipyard} />
          <div className="mt-10">
            <ShipyardDemo project={shipyard} />
          </div>
          <UnderTheHood project={shipyard} />
        </Flagship>

        <Flagship>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className={`${eyebrow} text-accent-ink`}>{soldra.status}</p>
              <h3 className="mt-3 text-title">{soldra.name}</h3>
              <p className="mt-4 text-prose text-ink-soft">{soldra.description}</p>
              <Links project={soldra} />
              <div className="mt-8">
                <SoldraSale />
              </div>
            </div>
            <div className="overflow-clip rounded-panel border border-line lg:col-span-7">
              <Clip project={soldra} />
            </div>
          </div>
          <UnderTheHood project={soldra} />
        </Flagship>

        <Reveal className="mt-section">
          <h3 className="text-2xl font-bold tracking-tight">Smaller projects</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            <li className="grid gap-6 py-8 md:grid-cols-12 md:gap-8">
              <div className="self-start overflow-clip rounded-lg border border-line md:col-span-5 lg:col-span-4">
                <Clip
                  project={storeAdmin}
                  sizes="(min-width: 1024px) 390px, (min-width: 768px) 40vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                />
              </div>
              <div className="md:col-span-7 lg:col-span-8">
                <h4 className="text-xl font-bold tracking-tight">{storeAdmin.name}</h4>
                <p className="mt-2 max-w-2xl text-muted">{storeAdmin.description}</p>
                <TechList project={storeAdmin} />
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                  <ExternalLink href={storeAdmin.live!}>Live demo</ExternalLink>
                  <ExternalLink href={storeAdmin.source!}>Source</ExternalLink>
                </div>
              </div>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
              <div>
                <h4 className="text-xl font-bold tracking-tight">{thisSite.name}</h4>
                <p className="mt-1 text-muted">{thisSite.description}</p>
              </div>
              <p className="text-sm font-semibold">
                <ExternalLink href={thisSite.source}>View source</ExternalLink>
              </p>
            </li>
          </ul>
          <p className="mt-6 font-semibold">
            <ExternalLink href={profile.github}>More on GitHub</ExternalLink>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Flagship({ children }: PropsWithChildren) {
  return (
    <Reveal className="mt-12 border-t border-line pt-12 lg:mt-20 lg:pt-16">
      <article>{children}</article>
    </Reveal>
  )
}

function Intro({ project }: { project: Project }) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
      <h3 className="text-headline lg:col-span-5">{project.name}</h3>
      <div className="lg:col-span-7">
        <p className="max-w-2xl text-prose text-ink-soft">{project.description}</p>
        <Links project={project} />
      </div>
    </div>
  )
}

function Links({ project }: { project: Project }) {
  if (!project.source) {
    return (
      <p className="mt-4 flex items-center gap-2 text-sm text-muted">
        <LockSimple weight="bold" className="size-4 shrink-0" aria-hidden />
        {project.note}
      </p>
    )
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className={buttonPrimary}>
          {project.liveLabel}
          <ArrowUpRight weight="bold" className={`size-4 ${nudgeUpRight}`} aria-hidden />
        </a>
      )}
      <a href={project.source} target="_blank" rel="noreferrer" className={buttonSecondary}>
        <GithubLogo weight="fill" className="size-4" aria-hidden />
        {project.sourceLabel}
      </a>
      {project.note && <span className="text-sm text-muted">{project.note}</span>}
    </div>
  )
}

function UnderTheHood({ project }: { project: Project }) {
  const highlights = project.highlights ?? []

  return (
    <div className="mt-10">
      <h4 className={`${eyebrow} text-muted`}>Under the hood</h4>
      <div
        className={`mt-3 grid items-start border-t border-line md:gap-x-12 ${highlights.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}
      >
        {highlights.map((item) => (
          <details key={item.title} className="group border-b border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold transition-colors hover:text-accent-ink [&::-webkit-details-marker]:hidden">
              {item.title}
              <Plus
                weight="bold"
                aria-hidden
                className="size-4 shrink-0 text-muted transition-transform duration-200 ease-out group-open:rotate-45"
              />
            </summary>
            <p className="max-w-2xl pb-5 leading-relaxed text-muted">{item.body}</p>
          </details>
        ))}
      </div>
      <TechList project={project} />
    </div>
  )
}

function TechList({ project }: { project: Project }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Built with">
      {project.stack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  )
}

function ExternalLink({ href, children }: PropsWithChildren<{ href: string }>) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={textLink}>
      <span className={underline}>{children}</span>
      <ArrowUpRight weight="bold" className={`size-3.5 ${nudgeUpRight}`} aria-hidden />
    </a>
  )
}
