import { useEffect, useState } from 'react'
import { Pause, Play } from '@phosphor-icons/react'
import type { Project } from '../data'
import { Clip } from './Clip'
import { buttonSecondary, eyebrow } from './ui'

const stages = [
  { name: 'Source', detail: 'Exact commit recorded' },
  { name: 'Build', detail: 'BuildKit makes an image' },
  { name: 'Start', detail: 'New container starts' },
  { name: 'Readiness', detail: 'HTTP check must pass' },
  { name: 'Route', detail: 'Traefik switches traffic' },
  { name: 'Running', detail: 'Release confirmed' },
]

type Step = { stage?: number; text: string; traffic: string; container: string }

const start: Step[] = [
  {
    stage: 0,
    text: 'A worker fetches an approved repository and records the exact commit.',
    traffic: 'Previous release',
    container: 'Not started',
  },
  { stage: 1, text: 'BuildKit builds the Dockerfile into an image.', traffic: 'Previous release', container: 'Not started' },
  { stage: 2, text: 'The new container starts next to the current one.', traffic: 'Previous release', container: 'Starting' },
]

const scenarios: { label: string; steps: Step[] }[] = [
  {
    label: 'It passes',
    steps: [
      ...start,
      {
        stage: 3,
        text: 'The new container is up, but it gets no traffic until it answers.',
        traffic: 'Previous release',
        container: 'Being checked',
      },
      {
        stage: 4,
        text: 'Traefik switches over. The worker checks that the proxy really reaches the new container.',
        traffic: 'Switching',
        container: 'Ready',
      },
      {
        stage: 5,
        text: 'The deployment is confirmed, and the previous release is marked superseded.',
        traffic: 'New release',
        container: 'Running',
      },
    ],
  },
  {
    label: 'It fails',
    steps: [
      ...start,
      {
        stage: 3,
        text: 'The check never passes, so the deployment fails. The route was never touched, so visitors stay on the previous release.',
        traffic: 'Previous release',
        container: 'Failed',
      },
    ],
  },
  {
    label: 'It crashes later',
    steps: [
      {
        text: 'The running container crashes. A reconciler compares what should be running with what is, and sees it missing.',
        traffic: 'Crashed container',
        container: 'Not started',
      },
      {
        stage: 2,
        text: 'A replacement starts from the saved image. Nothing is fetched or rebuilt.',
        traffic: 'Crashed container',
        container: 'Starting',
      },
      {
        stage: 3,
        text: 'The replacement has to pass the same check before it gets traffic.',
        traffic: 'Crashed container',
        container: 'Being checked',
      },
      { stage: 4, text: 'Traefik switches to the replacement.', traffic: 'Switching', container: 'Ready' },
      { stage: 5, text: 'The app is back on the same release.', traffic: 'Replacement', container: 'Running' },
    ],
  },
]

export function ShipyardDemo({ project }: { project: Project }) {
  const [scenario, setScenario] = useState(0)
  const [index, setIndex] = useState(scenarios[0].steps.length - 1)
  const [playing, setPlaying] = useState(false)

  const { steps } = scenarios[scenario]
  const step = steps[index]
  const atEnd = index === steps.length - 1
  const failed = step.container === 'Failed'

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setIndex(index + 1)
      if (index + 1 === steps.length - 1) setPlaying(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [playing, index, steps])

  const choose = (i: number) => {
    setScenario(i)
    setIndex(0)
    setPlaying(true)
  }

  const togglePlay = () => {
    if (atEnd) setIndex(0)
    setPlaying(!playing)
  }

  return (
    <div className="overflow-clip rounded-panel border border-line bg-surface">
      <ol className="grid grid-cols-3 border-b border-line lg:grid-cols-6">
        {stages.map((stage, i) => {
          const at = steps.findIndex((s) => s.stage === i)
          const isCurrent = step.stage === i
          const reached = at !== -1 && at <= index
          const missing = at === -1 && (i > (steps.at(-1)?.stage ?? 0) ? 'Not reached' : 'Skipped')
          return (
            <li key={stage.name} className="border-line not-nth-[3n+1]:border-l nth-[n+4]:border-t lg:not-first:border-l lg:nth-[n+4]:border-t-0">
              <button
                type="button"
                disabled={at === -1}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => {
                  setPlaying(false)
                  setIndex(at)
                }}
                className={`relative block h-full min-h-20 w-full px-3 py-3 text-left transition-colors sm:px-4 lg:py-5 ${isCurrent ? 'bg-sunken' : 'enabled:cursor-pointer enabled:hover:bg-sunken'}`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-accent transition-transform duration-300 ease-out ${reached ? '' : 'scale-x-0'}`}
                />
                <span className={`block text-sm font-semibold lg:text-base ${reached ? 'text-ink' : 'text-muted'}`}>{stage.name}</span>
                <span className={`mt-0.5 block text-xs leading-snug lg:text-sm ${isCurrent && failed ? 'text-accent-ink' : 'text-muted'}`}>
                  {isCurrent && failed ? 'Failed' : missing || stage.detail}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col p-5 sm:p-8 lg:col-span-5">
          <fieldset>
            <legend className="text-sm text-muted">What happens to the new release?</legend>
            <div className="mt-3 inline-flex flex-wrap rounded-lg border border-line">
              {scenarios.map((item, i) => (
                <label
                  key={item.label}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-3.5 text-sm font-semibold text-muted transition-colors hover:text-ink has-checked:bg-ink has-checked:text-canvas has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-ink"
                >
                  <input
                    type="radio"
                    name="shipyard-scenario"
                    checked={scenario === i}
                    onChange={() => choose(i)}
                    className="sr-only"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>

          <p aria-live="polite" className="mt-6 min-h-36 text-lg leading-relaxed sm:min-h-24 lg:min-h-40 xl:min-h-28">
            {step.text}
          </p>

          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
            <dt className="text-muted">Traffic goes to</dt>
            <dd className="font-semibold">{step.traffic}</dd>
            <dt className="text-muted">{scenario === 2 ? 'Replacement' : 'New container'}</dt>
            <dd className={`font-semibold ${failed ? 'text-accent-ink' : ''}`}>{step.container}</dd>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 lg:mt-auto lg:pt-6">
            <button type="button" onClick={togglePlay} className={buttonSecondary}>
              {playing ? <Pause weight="fill" className="size-4" aria-hidden /> : <Play weight="fill" className="size-4" aria-hidden />}
              {playing ? 'Pause' : atEnd ? 'Play again' : 'Continue'}
            </button>
            <p className={`${eyebrow} text-muted`}>Illustration, not a live environment</p>
          </div>
        </div>

        <div className="border-t border-line lg:col-span-7 lg:border-t-0 lg:border-l">
          <Clip project={project} />
        </div>
      </div>
    </div>
  )
}
