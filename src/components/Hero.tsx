import { ArrowRight, DownloadSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { profile } from '../data'
import { Astronaut } from './Astronaut'
import { HeroOrb } from './HeroOrb'
import { buttonPrimary, buttonSecondary, container, nudgeDown, textLink, underline } from './ui'

export function Hero() {
  return (
    <section id="top" className="hero relative isolate overflow-x-clip pt-28 sm:pt-32">
      <HeroOrb>
        <Astronaut perch="planet" />
      </HeroOrb>

      {/* The text sits above the planet but lets the pointer through to it. */}
      <div className={`${container} pointer-events-none relative *:pointer-events-auto *:w-fit`}>
        <h1 className="text-display">
          <span className="mb-4 block animate-rise font-sans text-lg leading-normal font-medium tracking-normal text-muted sm:text-xl">
            Hi, I'm {profile.firstName}.
          </span>{' '}
          {/* Fixed lines, so "the" always ends one and the astronaut has clear space above it. */}
          <span className="block animate-rise [animation-delay:50ms]">I build backend</span>{' '}
          <span className="block animate-rise [animation-delay:100ms]">
            systems and{' '}
            <span className="relative inline-block">
              the
              <Astronaut className="hidden lg:block" />
            </span>
          </span>{' '}
          <span className="block animate-rise [animation-delay:150ms]">apps on top of them.</span>
        </h1>

        <p className="mt-7 max-w-xl animate-rise text-prose text-muted [animation-delay:150ms] sm:text-lg sm:leading-relaxed">
          I'm a software engineer. I've built developer platform tools and AWS automation at Tripadvisor, and trading
          and monitoring systems at Jefferies.
        </p>

        <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:200ms]">
          <a href={profile.resume} download className={buttonPrimary}>
            <DownloadSimple weight="bold" className={`size-4 ${nudgeDown}`} aria-hidden />
            Download resume
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={buttonSecondary}>
            <GithubLogo weight="fill" className="size-4" aria-hidden />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={buttonSecondary}>
            <LinkedinLogo weight="fill" className="size-4" aria-hidden />
            LinkedIn
          </a>
        </div>

        <a href="#contact" className={`${textLink} mt-6 animate-rise text-sm font-medium [animation-delay:200ms]`}>
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          <span className={underline}>Open to software engineering roles</span>
          <ArrowRight weight="bold" className="size-3.5 transition-transform group-hover/link:translate-x-0.5 max-sm:hidden" aria-hidden />
        </a>
      </div>
    </section>
  )
}
