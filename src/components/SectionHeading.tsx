import { Reveal } from './Reveal'
import { eyebrow } from './ui'

type SectionHeadingProps = {
  label: string
  title: string
  aside?: string
}

export function SectionHeading({ label, title, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className={`${eyebrow} text-accent-ink`}>{label}</p>
      <h2 className="mt-4 max-w-4xl text-title">
        {title} {aside && <span className="text-faint">{aside}</span>}
      </h2>
    </Reveal>
  )
}
