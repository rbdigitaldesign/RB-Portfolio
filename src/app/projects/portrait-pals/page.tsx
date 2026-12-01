import type { Metadata } from 'next';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { ProjectNavigation } from '@/components/project-navigation';
import { CaseStudyLayout } from '@/components/case-study-layout';
import { CaseStudyTOC } from '@/components/case-study-toc';
import { CaseStudyHeader } from '@/components/case-study-header';
import { TodoNote } from '@/components/todo-note';

export const metadata: Metadata = {
  title: 'Portrait Pals: case study',
  description: 'TODO: one-line description of Portrait Pals for search results and link previews.',
};

const SECTIONS = [
  { id: 'problem', label: 'Problem' },
  { id: 'role', label: 'My role' },
  { id: 'users', label: 'Users' },
  { id: 'research', label: 'Research' },
  { id: 'flows', label: 'Key flows' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'accessibility', label: 'Accessibility and privacy' },
  { id: 'ai', label: 'AI in the build workflow' },
  { id: 'trial', label: 'What happened in the trial' },
  { id: 'next', label: 'What I would do next' },
  { id: 'screens', label: 'Screens' },
];

/**
 * Portrait Pals case study.
 *
 * Every section is a TODO placeholder until the content is supplied.
 * Structure mirrors the heat-safe riding case study. Remove each TodoNote
 * as its section is written.
 */
export default function PortraitPalsPage() {
  return (
    <CaseStudyLayout>
      <CaseStudyHeader slug="portrait-pals" />
      <ProjectNavigation
        prevProject={{ slug: 'wellness-features-heat-safe-riding' }}
        nextProject={{ slug: 'bestie-health-club' }}
      />

      <div className="text-center mb-12">
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          TODO: one sentence on what Portrait Pals is and who it is for.
        </p>
        <div className="mt-4 text-muted-foreground">
          <Badge>Case study</Badge> <Badge>Mobile</Badge> <Badge>AI-assisted build</Badge>
        </div>
      </div>

      {/* At a glance */}
      <section aria-labelledby="glance-heading" className="mb-12">
        <h2 id="glance-heading" className="sr-only">At a glance</h2>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground mb-1">Outcome</dt>
            <dd className="font-medium">TODO: one-line outcome, with the source of any number.</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Role</dt>
            <dd className="font-medium">TODO: role</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Timeframe</dt>
            <dd className="font-medium">TODO: start and end, or duration</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Tools</dt>
            <dd className="font-medium">TODO: design, build and testing tools</dd>
          </div>
        </dl>
      </section>

      <div className="grid lg:grid-cols-4 gap-12">
        <aside className="hidden lg:block lg:col-span-1">
          <CaseStudyTOC items={SECTIONS.map((s) => ({ href: `#${s.id}`, label: s.label }))} />
        </aside>

        <main className="lg:col-span-2 space-y-12">
          <section id="problem" className="cs-section">
            <h2 className="cs-h2">Problem</h2>
            <TodoNote>What problem does Portrait Pals solve, for whom, and why it mattered enough to build.</TodoNote>
          </section>

          <section id="role" className="cs-section">
            <h2 className="cs-h2">My role</h2>
            <TodoNote>What you owned end to end, who else was involved, and where the boundaries were.</TodoNote>
          </section>

          <section id="users" className="cs-section">
            <h2 className="cs-h2">Users</h2>
            <TodoNote>Who the users are, how many took part in the trial, and what context they use the app in.</TodoNote>
          </section>

          <section id="research" className="cs-section">
            <h2 className="cs-h2">Research</h2>
            <TodoNote>Methods used, number of participants, and the two or three findings that shaped the design. Numbers need a source.</TodoNote>
          </section>

          <section id="flows" className="cs-section">
            <h2 className="cs-h2">Key flows</h2>
            <TodoNote>The main flows, for example onboarding, capture, review and share. One short paragraph per flow, with screenshots.</TodoNote>
          </section>

          <section id="decisions" className="cs-section">
            <h2 className="cs-h2">Design decisions</h2>
            <TodoNote>Three to five decisions, each with the option you chose, the option you rejected, and the reason.</TodoNote>
          </section>

          <section id="accessibility" className="cs-section">
            <h2 className="cs-h2">Accessibility and privacy</h2>
            <TodoNote>What was checked against WCAG 2.1 AA, what was found and fixed, and how user photos and data are handled.</TodoNote>
          </section>

          <section id="ai" className="cs-section">
            <h2 className="cs-h2">AI in the build workflow</h2>
            <TodoNote>Which AI tools were used, for what, what they got wrong, and how the output was reviewed before it shipped.</TodoNote>
          </section>

          <section id="trial" className="cs-section">
            <h2 className="cs-h2">What happened in the trial</h2>
            <TodoNote>Who used it, for how long, what worked, what did not, and any measured result with its source.</TodoNote>
          </section>

          <section id="next" className="cs-section">
            <h2 className="cs-h2">What I would do next</h2>
            <TodoNote>The next two or three changes, and the evidence from the trial that points to them.</TodoNote>
          </section>

          <section id="screens" className="cs-section">
            <h2 className="cs-h2">Screens</h2>
            <TodoNote>Add mobile screenshots to public/images/portrait-pals and list them here with descriptive alt text.</TodoNote>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="relative aspect-[9/19.5] rounded-2xl border border-border bg-muted overflow-hidden"
                >
                  <Image
                    src="/images/portrait-pals/cover-placeholder.svg"
                    alt={`Placeholder for Portrait Pals screenshot ${n}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Quick facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <h3 className="font-semibold mb-1">Context</h3>
                <p className="text-muted-foreground">TODO: side project, client work or trial</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Platform</h3>
                <p className="text-muted-foreground">TODO: iOS, Android, web</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Status</h3>
                <p className="text-muted-foreground">TODO: in trial, live, paused</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Links</h3>
                <p className="text-muted-foreground">TODO: app store, web app or repository, if public</p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <ScrollToTopButton />
    </CaseStudyLayout>
  );
}
