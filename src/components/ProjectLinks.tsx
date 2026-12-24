import { ArrowUpRight, GithubLogo, LockSimple } from '@phosphor-icons/react'
import type { Project } from '../data'
import { buttonPrimary, buttonSecondary, nudgeUpRight } from './ui'

export function ProjectLinks({ project, onCaseStudy = false }: { project: Project; onCaseStudy?: boolean }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className={buttonPrimary}>
          {project.liveLabel}
          <ArrowUpRight weight="bold" className={`size-4 ${nudgeUpRight}`} aria-hidden />
        </a>
      )}
      {!onCaseStudy && (
        <a
          href={project.caseStudy}
          aria-label={`Case study: ${project.name}`}
          className={project.live ? buttonSecondary : buttonPrimary}
        >
          Case study
        </a>
      )}
      {project.source && (
        <a href={project.source} target="_blank" rel="noreferrer" className={buttonSecondary}>
          <GithubLogo weight="fill" className="size-4" aria-hidden />
          {project.sourceLabel}
        </a>
      )}
      <span className="flex items-center gap-2 text-sm text-muted">
        {!project.source && <LockSimple weight="bold" className="size-4 shrink-0" aria-hidden />}
        {project.note}
      </span>
    </div>
  )
}

export function TechList({ project }: { project: Project }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Built with">
      {project.stack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  )
}
