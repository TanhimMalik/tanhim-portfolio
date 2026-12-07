import { useRef, type PropsWithChildren } from 'react'
import { ArrowRight, DownloadSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { profile } from '../data'
import { useCursorPull } from '../useCursorPull'
import { Astronaut } from './Astronaut'
import { HeroOrb } from './HeroOrb'
import { Reveal } from './Reveal'
import { buttonPrimary, buttonSecondary, container, eyebrow, nudgeDown } from './ui'

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null)
  useCursorPull(glowRef)

  return (
    <section id="top" className="relative isolate overflow-clip pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div ref={glowRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div data-pull="1" className="absolute -top-32 right-[-8%]">
          <div className="size-[34rem] animate-drift-a rounded-full bg-[#ffb28a] opacity-45 blur-[110px] dark:opacity-15" />
        </div>
        <div data-pull="0.6" className="absolute top-24 left-[-12%]">
          <div className="size-[28rem] animate-drift-b rounded-full bg-[#a9c1ea] opacity-30 blur-[110px] dark:opacity-10" />
        </div>
      </div>

      <div className={container}>
        <Reveal>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pr-3.5 pl-3 text-sm text-muted shadow-sm backdrop-blur transition hover:border-ink/20 hover:text-ink"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            Open to <span className="font-semibold text-ink">software engineering roles</span>
            <ArrowRight weight="bold" className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>

        <h1 className="mt-8 max-w-5xl text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] font-bold tracking-[-0.045em]">
          <Words text={`Hi, I'm ${profile.firstName}.`} start={0} />{' '}
          {/* On desktop the middle line is fixed so "the" ends a line and the astronaut has clear space above it. */}
          <span className="block text-faint">
            <Words text="I build backend" start={3} />{' '}
            <span className="lg:block">
              <Words text="systems and the" start={6} perch={2}>
                <Astronaut className="hidden lg:block" />
              </Words>
            </span>{' '}
            <Words text="apps on top of them." start={9} />
          </span>
        </h1>

        <Reveal delay={160}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            I'm a software engineer. I've built developer platform tools and AWS automation at Tripadvisor, and trading
            and monitoring systems at Jefferies.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap gap-3">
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
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-16 flex items-center justify-between gap-4">
            <div className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3">
              <span className={`${eyebrow} text-muted`}>Previously at</span>
              <span className="font-display text-2xl font-bold tracking-tight text-ink-soft">Tripadvisor</span>
              <span className="font-display text-2xl font-bold tracking-tight text-ink-soft">Jefferies</span>
            </div>
            <HeroOrb compact>
              <Astronaut perch="planet" />
            </HeroOrb>
          </div>
        </Reveal>
      </div>

      <HeroOrb />
    </section>
  )
}

// Splits a line into words that rise in one after another. `children` sit on the word at `perch`.
function Words({ text, start, perch, children }: PropsWithChildren<{ text: string; start: number; perch?: number }>) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span
        className={`inline-block animate-rise ${i === perch ? 'relative' : ''}`}
        style={{ animationDelay: `${80 + (start + i) * 55}ms` }}
      >
        {word}
        {i === perch && children}
      </span>
    </span>
  ))
}
