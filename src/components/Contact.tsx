import { useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  FileText,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import { profile } from '../data'
import { Astronaut } from './Astronaut'
import { Reveal } from './Reveal'
import { buttonPrimary, buttonSecondary, container, nudgeDown, nudgeUp, nudgeUpRight, underline } from './ui'

const copyLabels = { idle: 'Copy email', copied: 'Copied', failed: "Couldn't copy" }

export function Contact() {
  const [copyState, setCopyState] = useState<keyof typeof copyLabels>('idle')

  const copyEmail = () => {
    const show = (state: keyof typeof copyLabels) => {
      setCopyState(state)
      window.setTimeout(() => setCopyState('idle'), 2000)
    }
    navigator.clipboard.writeText(profile.email).then(
      () => show('copied'),
      () => show('failed'),
    )
  }

  const links = [
    { label: 'GitHub', href: profile.github, Icon: GithubLogo },
    { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinLogo },
  ]
  const row =
    'group/link flex min-h-14 items-center gap-3 border-b border-line font-semibold transition-colors hover:text-accent-ink'

  // Over half the screen tall, so the nav can still mark Contact at the end of the page.
  return (
    <footer id="contact" className="flex min-h-[56svh] flex-col pb-10">
      <div className={`${container} flex grow flex-col`}>
        <Reveal className="grid gap-10 border-t border-line py-section lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-display">
              Let's{' '}
              <span className="relative inline-block">
                talk.
                <Astronaut seat={{ x: 0.934, y: 0.132 }} watch="viewer" journey="arrives" greet />
              </span>
            </h2>
            <p className="mt-6 text-xl text-ink-soft">Whether it's a role, a project or a question.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className={buttonPrimary}>
                <EnvelopeSimple weight="bold" className="size-4" aria-hidden />
                {profile.email}
              </a>
              <button type="button" onClick={copyEmail} className={buttonSecondary}>
                {copyState === 'copied' ? (
                  <Check weight="bold" className="size-4 text-accent-ink" aria-hidden />
                ) : (
                  <Copy weight="bold" className="size-4" aria-hidden />
                )}
                <span aria-live="polite">{copyLabels[copyState]}</span>
              </button>
            </div>
          </div>

          <ul className="border-t border-line lg:col-span-5 lg:self-end">
            {links.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className={row}>
                  <Icon weight="fill" className="size-5" aria-hidden />
                  {label}
                  <ArrowUpRight weight="bold" className={`ml-auto size-4 ${nudgeUpRight}`} aria-hidden />
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download className={row}>
                <FileText weight="fill" className="size-5" aria-hidden />
                Resume
                <DownloadSimple weight="bold" className={`ml-auto size-4 ${nudgeDown}`} aria-hidden />
              </a>
            </li>
          </ul>
        </Reveal>

        <div className="mt-auto flex flex-col-reverse gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className="group/link inline-flex min-h-6 items-center gap-1.5 font-medium transition-colors hover:text-ink">
            <span className={underline}>Back to top</span>
            <ArrowUp weight="bold" className={`size-3.5 ${nudgeUp}`} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
