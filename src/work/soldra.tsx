import { Clip } from '../components/Clip'
import { SoldraSale } from '../components/SoldraSale'
import { projects } from '../data'
import { mount } from '../mount'
import { Bullets, CaseStudy, Flow, Section } from './CaseStudy'

const [callback, , soldra] = projects
const [importer, fees, tax] = soldra.highlights!

// The IRS estimated-tax periods and their usual due dates.
const periods = [
  { name: 'Q1', months: 'Jan to Mar', due: 'Apr 15', span: 'sm:col-span-3' },
  { name: 'Q2', months: 'Apr and May', due: 'Jun 15', span: 'sm:col-span-2' },
  { name: 'Q3', months: 'Jun to Aug', due: 'Sep 15', span: 'sm:col-span-3' },
  { name: 'Q4', months: 'Sep to Dec', due: 'Jan 15', span: 'sm:col-span-4' },
]

const page = mount(
  <CaseStudy
    project={soldra}
    next={callback}
    hero={
      <div className="overflow-clip rounded-panel border border-line">
        <Clip project={soldra} sizes="(min-width: 1280px) 1216px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)" />
      </div>
    }
  >
    <Section title="The problem">
      <p>
        People who resell online often use several marketplaces. Each one charges its own fees and exports sales in its own
        format, so the amount that lands in your account doesn't tell you what a sale earned or what to set aside for tax.
      </p>
    </Section>

    <Section title="How it fits together" wide>
      <Flow
        label="How a sale moves through Soldra"
        steps={[
          [{ title: 'CSV export', body: 'From any of six marketplaces' }],
          [{ title: 'Parser', body: 'One for each marketplace format' }],
          [{ title: 'Fee rule', body: "Read from a table, or the export's actual fee" }],
          [{ title: 'Profit', body: 'After fees and item cost' }],
          [{ title: 'Tax quarter', body: 'What to set aside, and by when' }],
        ]}
      />
    </Section>

    <Section title={importer.title}>
      <p>{importer.body}</p>
    </Section>

    <Section title={fees.title}>
      <p>{fees.body}</p>
      <div className="max-w-md pt-4 text-base text-ink">
        <SoldraSale />
      </div>
    </Section>

    <Section title={tax.title}>
      <p>{tax.body}</p>
      <ol className="grid gap-px overflow-clip rounded-panel border border-line bg-line sm:grid-cols-12">
        {periods.map((period) => (
          <li key={period.name} className={`bg-surface px-4 py-4 ${period.span}`}>
            <p className="font-display text-xl font-bold tracking-tight text-ink">{period.name}</p>
            <p className="text-sm">{period.months}</p>
            <p className="mt-2 text-sm text-muted">Due {period.due}</p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted">Each block is as wide as the months it covers.</p>
    </Section>

    <Section title="Where it stands">
      <Bullets
        items={[
          "Soldra is a work in progress, and there's no public demo.",
          "The code is in a private repo. I'm happy to walk through it.",
          'Each marketplace parser has its own test suite.',
          'Income and state tax use the rates you enter.',
        ]}
      />
    </Section>
  </CaseStudy>,
)

export default page
