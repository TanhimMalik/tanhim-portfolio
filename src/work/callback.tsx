import history from '../assets/projects/callback-history.webp'
import { Clip } from '../components/Clip'
import { EventReplay } from '../components/EventReplay'
import { projects } from '../data'
import { mount } from '../mount'
import { Bullets, CaseStudy, Flow, Points, Section } from './CaseStudy'

const [callback, shipyard] = projects
const [events, fit, rules, tests] = callback.highlights!

const results = [
  ['Of the email it reads, how much is about a job', '41%', '78%', '92%'],
  ['Of all job email, how much it reads', '100%', '92%', '92%'],
  ['Job email classified correctly', '89.5%', '92.1%', '92.1%'],
  ['Confident but wrong updates', '4', '2', '2'],
  ['Model calls', 'None', 'None', '10 of 103'],
]

const page = mount(
  <CaseStudy
    project={callback}
    next={shipyard}
    hero={
      <div className="overflow-clip rounded-panel border border-line">
        <Clip project={callback} sizes="(min-width: 1280px) 1216px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)" />
      </div>
    }
  >
    <Section title="The problem">
      <p>
        News about a job application comes from several places: the form you submit, your inbox and your own notes. It
        arrives late, out of order and sometimes twice.
      </p>
      <p>
        A tracker that only stores the latest status can't say why that status changed, and it can't take back a wrong
        update. Callback has to do both, because it changes statuses on its own.
      </p>
    </Section>

    <Section title="How it fits together" wide>
      <Flow
        label="How an update moves through Callback"
        steps={[
          [
            { title: 'Chrome extension', body: 'Records an application when you submit it' },
            { title: 'Gmail', body: 'Read-only, in small batches, oldest first' },
            { title: 'You', body: 'A change you make always wins' },
          ],
          [{ title: 'Rules and matching', body: 'Work out what happened and which application it belongs to' }],
          [{ title: 'Event history', body: 'Append-only, stored in PostgreSQL' }],
          [{ title: 'Status', body: 'Worked out by replaying the events' }],
        ]}
      />
      <p className="max-w-3xl pt-3">
        It's one Next.js app that holds the UI, the API and the business logic, plus the extension and a shared package
        of plain domain code. There are no queues or background workers. Status rules, matching, email classification
        and fit scoring are pure functions, so they can be tested without a database or a network.
      </p>
    </Section>

    <Section title={events.title}>
      <p>{events.body}</p>
      <p>
        Automatic events only move a status forward. An offer, rejection or withdrawal applies from any active status,
        and after one, only a manual change moves the application.
      </p>
      <div className="pt-4 text-base text-ink">
        <EventReplay />
      </div>
      <figure className="pt-4">
        <img
          src={history}
          width={1600}
          height={1567}
          loading="lazy"
          decoding="async"
          alt="Callback's activity for one sample application. Each event shows its date, its source, the sentence from the email behind it, and the status change it caused."
          className="rounded-panel border border-line"
        />
        <figcaption className="mt-3 text-sm text-muted">
          One application in the demo, with sample data. Updates from Gmail show the sentence behind them.
        </figcaption>
      </figure>
    </Section>

    <Section title={rules.title}>
      <p>{rules.body}</p>
      <p>
        The model has no tools, its answer has to fit a schema, and the sentence it quotes has to appear in the email.
        How sure Callback is decides what happens next:
      </p>
      <Points
        items={[
          { title: '0.95 or more', body: 'Applied.' },
          { title: '0.75 to 0.94', body: 'Applied and marked as automatic, with undo.' },
          { title: '0.50 to 0.74', body: 'You are asked in Review.' },
          { title: 'Below 0.50', body: 'Nothing changes.' },
        ]}
      />
      <p>
        Matching works the same way. If two applications are close, Callback asks. It never guesses between two roles
        at one company.
      </p>
    </Section>

    <Section title="What the numbers say">
      <p>
        These come from 103 held-out messages in one real inbox, labeled by hand. A separate half of that inbox was used
        for tuning.
      </p>
      <table className="w-full text-left text-sm sm:text-base">
        <thead className="align-bottom text-sm text-muted">
          <tr className="border-b border-line">
            <th scope="col" className="py-3 pr-3 sm:pr-4 font-medium">
              Measure
            </th>
            <th scope="col" className="py-3 pr-3 sm:pr-4 font-medium">
              First rules
            </th>
            <th scope="col" className="py-3 pr-3 sm:pr-4 font-medium">
              Rules now
            </th>
            <th scope="col" className="py-3 font-medium">
              Rules and model
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map(([measure, ...values]) => (
            <tr key={measure} className="border-b border-line">
              <th scope="row" className="py-3 pr-3 sm:pr-4 font-normal">
                {measure}
              </th>
              {values.map((value, i) => (
                <td key={i} className={`py-3 pr-3 sm:pr-4 tabular-nums ${i === 2 ? 'font-semibold text-ink' : ''}`}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The model didn't raise the share of job email classified correctly. What it did was filter out mail that has
        nothing to do with a job.
      </p>
    </Section>

    <Section title={fit.title}>
      <p>{fit.body}</p>
      <Points
        items={[
          { title: 'Skills', body: 'Up to 40 points' },
          { title: 'Seniority', body: 'Up to 25 points' },
          { title: 'Domain', body: 'Up to 20 points' },
          { title: 'Location and pay', body: 'Up to 15 points' },
        ]}
      />
    </Section>

    <Section title="What a real inbox changed">
      <p>
        The first sync of a real inbox found 11 applications. After the fixes, the same 90 days produced 65. Sync now
        reads the oldest mail first, so a rejection doesn't arrive before the application it closes, and dates decide
        which application an email belongs to.
      </p>
    </Section>

    <Section title={tests.title}>
      <p>{tests.body}</p>
    </Section>

    <Section title="Limits">
      <Bullets
        items={[
          'The test inbox had no interviews or offers in it. Those rest on made-up test emails alone.',
          'Half of the rejections in the held-out messages were missed, with or without the model.',
          'The rules were tuned on this inbox before it was split, so the results look better than they would on a new one.',
          "Gmail access runs in Google's testing mode: only listed test users can connect, and access ends every 7 days.",
          'The extension installs from the repository, not from the Chrome Web Store.',
          "Fit scores haven't been checked against real outcomes, so they're a second opinion.",
        ]}
      />
    </Section>
  </CaseStudy>,
)

export default page
