import { ShipyardDemo } from '../components/ShipyardDemo'
import { projects } from '../data'
import { mount } from '../mount'
import { Bullets, CaseStudy, Flow, Points, Section } from './CaseStudy'

const [, shipyard, soldra] = projects
const [build, check, recover, live] = shipyard.highlights!

const page = mount(
  <CaseStudy project={shipyard} next={soldra} hero={<ShipyardDemo project={shipyard} />}>
    <Section title="The problem">
      <p>
        Replacing a running app is risky. If the new version is broken, visitors shouldn't be sent to it. If a container
        dies later, something has to notice and bring it back.
      </p>
      <p>Shipyard handles both on one machine, and keeps a record of what it did and why something failed.</p>
    </Section>

    <Section title="How it fits together" wide>
      <Flow
        label="How a deployment moves through Shipyard"
        steps={[
          [{ title: 'Git repository', body: 'Has to be on the approved list' }],
          [{ title: 'Go worker', body: 'Runs one deployment at a time' }],
          [
            { title: 'BuildKit', body: 'Builds the Dockerfile into an image' },
            { title: 'Docker', body: 'Runs the container with CPU and memory limits' },
          ],
          [{ title: 'Readiness check', body: 'HTTP, before any traffic' }],
          [{ title: 'Traefik', body: 'Sends visitors to the active release' }],
        ]}
      />
      <p className="max-w-3xl pt-3">
        PostgreSQL holds every deployment, its events, the release that should be running and what Docker last reported.
        A Next.js dashboard reads from the same Go API.
      </p>
    </Section>

    <Section title={build.title}>
      <p>{build.body}</p>
    </Section>

    <Section title={check.title}>
      <p>{check.body}</p>
      <Points
        items={[
          {
            title: 'Ready means',
            body: 'An HTTP 2xx answer from the app. Redirects are rejected, and the check retries for up to 30 seconds by default.',
          },
          {
            title: 'Switched means',
            body: 'A request through Traefik comes back with a marker that belongs to that exact container.',
          },
          {
            title: 'Old release',
            body: 'It gets five seconds after the switch. The worker then confirms the new one is serving before it stops the old one.',
          },
        ]}
      />
    </Section>

    <Section title={recover.title}>
      <p>{recover.body}</p>
      <p>
        The worker looks every five seconds between deployments. If a recovery fails, it waits 30 seconds before it tries
        again.
      </p>
    </Section>

    <Section title="Stop when the answer isn't clear">
      <p>
        Docker, the database or the proxy can fail halfway through a switch. When the result is unknown, the worker keeps
        the unfinished work and stops for a person to look, instead of guessing. After a restart, it either finishes a
        switch it can verify or restores the previous route.
      </p>
    </Section>

    <Section title={live.title}>
      <p>{live.body}</p>
    </Section>

    <Section title="Trade-offs">
      <Points
        items={[
          {
            title: 'One worker',
            body: 'One deployment at a time is easier to reason about. The cost is that a long build delays the next crash check.',
          },
          {
            title: 'Saved images',
            body: 'Recovery is quick and runs the exact same commit. If the image is gone, Shipyard asks for a person and does not rebuild a different one.',
          },
          {
            title: 'Route files',
            body: 'The worker writes a config file for each project, so Traefik never needs access to the Docker socket.',
          },
        ]}
      />
    </Section>

    <Section title="Testing">
      <p>
        Go tests run with the race detector on. Integration tests use a real PostgreSQL database, and with a Linux Docker
        engine they also cover real builds, containers and readiness checks.
      </p>
    </Section>

    <Section title="Limits">
      <Bullets
        items={[
          'It runs locally. There is no public demo and no remote admin access yet.',
          "One host can't survive that machine failing.",
          "It's for approved repositories. It isn't built to run hostile code.",
          "Images and build cache are kept, not cleaned up, in this version.",
          "You can't stop an app from the dashboard yet.",
        ]}
      />
    </Section>
  </CaseStudy>,
)

export default page
