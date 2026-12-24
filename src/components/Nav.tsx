import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DownloadSimple, List, Moon, Sun, X } from '@phosphor-icons/react'
import { profile } from '../data'
import { toggleTheme } from '../theme'
import { nudgeDown } from './ui'

const LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]

// The theme you'd switch to. CSS picks it, so it's right before the script loads.
const ThemeName = () => (
  <>
    <span className="dark:hidden">dark mode</span>
    <span className="hidden dark:inline">light mode</span>
  </>
)

const ThemeIcon = () => (
  <>
    <Moon weight="bold" className="size-5 dark:hidden" aria-hidden />
    <Sun weight="bold" className="hidden size-5 dark:block" aria-hidden />
  </>
)

// On a case study the links lead back to the homepage's sections, and Work stays marked.
export function Nav({ caseStudy = false }: { caseStudy?: boolean }) {
  const base = caseStudy ? '/' : ''
  const [active, setActive] = useState(caseStudy ? '#work' : '')
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false, instant: true })
  const linksRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const target = hovered ?? active

  useLayoutEffect(() => {
    const measure = () => {
      const link = target ? linksRef.current?.querySelector<HTMLElement>(`a[href$="${target}"]`) : null
      setPill((prev) =>
        link
          ? { left: link.offsetLeft, width: link.offsetWidth, visible: true, instant: !prev.visible }
          : { ...prev, visible: false },
      )
    }
    measure()
    document.fonts.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [target])

  useEffect(() => {
    // Education has no link, so nothing is marked there.
    const targets = ['#top', '#education', ...LINKS.map((link) => link.href)]
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? '' : `#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    const onOutside = (e: Event) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [open])

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-3xl items-center justify-between gap-2 rounded-full border border-line/80 bg-surface/90 p-1.5 pl-2 shadow-float backdrop-blur-md"
      >
        <a href={caseStudy ? '/' : '#top'} className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight whitespace-nowrap">
          <svg viewBox="0 0 64 64" aria-hidden className="size-8 shrink-0">
            <rect width="64" height="64" rx="16" className="fill-ink" />
            <path d="M14 15h28v8H32v26h-8V23H14z" className="fill-canvas" />
            <circle cx="46" cy="44.5" r="5" className="fill-accent" />
          </svg>
          <span className="max-[22rem]:sr-only">{profile.name}</span>
        </a>

        <div ref={linksRef} className="relative hidden md:block" onPointerLeave={() => setHovered(null)}>
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-sunken duration-300 ease-out ${
              pill.instant ? 'transition-opacity' : 'transition-[transform,width,opacity]'
            }`}
            style={{ width: pill.width, transform: `translateX(${pill.left}px)`, opacity: pill.visible ? 1 : 0 }}
          />
          <ul className="relative flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={base + link.href}
                  aria-current={active === link.href ? 'location' : undefined}
                  onPointerEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  className={`block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    target === link.href ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="hidden size-10 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-sunken md:grid"
          >
            <span className="sr-only">
              Switch to <ThemeName />
            </span>
            <ThemeIcon />
          </button>
          <a
            href={profile.resume}
            download
            className="group/btn inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-canvas transition hover:bg-ink-soft"
          >
            Resume
            <DownloadSimple weight="bold" className={`size-4 ${nudgeDown}`} aria-hidden />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-sunken md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <List className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-3xl rounded-panel border border-line bg-surface p-2 shadow-float md:hidden"
      >
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={base + link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-sunken"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-1 border-t border-line pt-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-sunken"
            >
              <span className="first-letter:uppercase">
                <ThemeName />
              </span>
              <ThemeIcon />
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
