import { ArrowDown } from '@phosphor-icons/react'
import { impact } from '../data'
import { CountUp } from './CountUp'
import { container, eyebrow } from './ui'

// Phones and tablets: the lead number, then two side by side, then the last one. Desktop: one row.
const cells = [
  'col-span-2 lg:col-span-1',
  'border-t lg:border-t-0 lg:border-l lg:pl-7',
  'border-t border-l pl-4 lg:border-t-0 lg:pl-7',
  'col-span-2 border-t lg:col-span-1 lg:border-t-0 lg:border-l lg:pl-7',
]

export function Impact() {
  return (
    // Below lg the planet sets behind this section's top edge.
    <section aria-label="Impact" className="relative border-line max-lg:border-t max-lg:bg-canvas">
      <div className={container}>
        <ul className="grid grid-cols-2 border-line lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:border-t">
          {impact.map((item, i) => (
            <li key={item.label} className={`border-line ${cells[i]}`}>
              {/* Links to the Experience bullet this number comes from (see withMetrics). */}
              <a href={`#metric-${parseInt(item.value, 10)}`} className="group flex h-full flex-col py-7 pr-5 lg:py-8">
                <span
                  className={`flex items-end font-display font-bold tracking-[-0.045em] lg:h-20 ${
                    i === 0 ? 'text-7xl leading-none text-accent-ink' : 'text-4xl leading-none sm:text-5xl sm:leading-none'
                  }`}
                >
                  {item.qualifier && (
                    <span className="mr-1.5 pb-[0.2em] font-sans text-base leading-none font-medium tracking-normal whitespace-nowrap text-muted">
                      {item.qualifier}
                    </span>
                  )}
                  <CountUp value={item.value} />
                </span>
                <span className="mt-4 block max-w-xs text-sm leading-relaxed text-muted">{item.label}</span>
                <span className={`${eyebrow} mt-4 inline-flex items-center gap-1.5 text-muted transition-colors group-hover:text-ink lg:mt-auto lg:pt-4`}>
                  {item.where}
                  <ArrowDown
                    weight="bold"
                    aria-hidden
                    className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
