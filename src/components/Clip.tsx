import { useRef, useState } from 'react'
import { Pause, Play } from '@phosphor-icons/react'
import type { Project } from '../data'

const wide =
  '(min-width: 1280px) 700px, (min-width: 1024px) 56vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)'

// A screenshot with a button that plays the screen recording over it, then returns to the screenshot.
export function Clip({ project, sizes = wide }: { project: Project; sizes?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => setStarted(false))
    else video.pause()
  }

  return (
    <div className="relative h-full">
      <img
        src={project.screenshot}
        srcSet={`${project.screenshotSmall} 800w, ${project.screenshot} 1600w`}
        sizes={sizes}
        width={1600}
        height={project.height}
        loading="lazy"
        decoding="async"
        alt={project.alt}
        className="size-full object-cover object-left-top"
      />
      <video
        ref={videoRef}
        src={project.clip}
        muted
        playsInline
        preload="none"
        aria-hidden
        onPlaying={() => {
          setStarted(true)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setStarted(false)}
        className={`pointer-events-none absolute inset-0 size-full object-cover object-left-top transition-opacity duration-300 ${started ? 'opacity-100' : 'opacity-0'}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play clip'}: ${project.name}`}
        className="absolute right-3 bottom-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-night px-4 text-sm font-semibold text-night-ink transition-colors hover:border-white/40"
      >
        {playing ? <Pause weight="fill" className="size-4" aria-hidden /> : <Play weight="fill" className="size-4" aria-hidden />}
        {playing ? 'Pause' : 'Play clip'}
      </button>
    </div>
  )
}
