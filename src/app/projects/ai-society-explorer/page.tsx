import type { Metadata } from 'next';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ExternalLink } from 'lucide-react';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { ProjectNavigation } from '@/components/project-navigation';
import { CaseStudyLayout } from '@/components/case-study-layout';
import { CaseStudyTOC } from '@/components/case-study-toc';
import { CaseStudyHeader } from '@/components/case-study-header';

export const metadata: Metadata = {
  title: 'AI and Society Explorer: case study',
  description:
    'A four-step Lovable prototype that helps students prepare for an AI and Society workshop: choose a theme, weigh the good, bad and ugly, save three cards, reflect and export. Approved by the academic lead and handed to the media team.',
};

const LIVE_URL = 'https://societal-ai-journey.lovable.app/';

const SECTIONS = [
  { id: 'problem', label: 'Problem' },
  { id: 'role', label: 'My role' },
  { id: 'flow', label: 'The four steps' },
  { id: 'evolution', label: 'How it evolved' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'cut', label: 'What was cut' },
  { id: 'governance', label: 'Governance and guardrails' },
  { id: 'handover', label: 'Handover to the media team' },
  { id: 'media-team', label: 'Working with the media team' },
  { id: 'production', label: 'From prototype to production' },
  { id: 'learned', label: 'What I learned' },
  { id: 'next', label: 'What I would do differently' },
  { id: 'screens', label: 'Screens' },
];

/**
 * AI and Society Explorer case study.
 *
 * Written from the project brief (5 March 2026), the scoping specification and
 * the post-build review of the Lovable prototype. Card and reference counts are
 * from the prototype's data files at handover.
 */
export default function AiSocietyExplorerPage() {
  return (
    <CaseStudyLayout>
      <CaseStudyHeader slug="ai-society-explorer" />
      <ProjectNavigation
        prevProject={{ slug: 'big-list-of-tools' }}
        nextProject={{ slug: 'tux-for-learning-design' }}
      />

      <div className="text-center mb-12">
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          A short, self-contained web tool that helps students prepare for an in-class workshop
          on the societal impacts of AI. Pick a theme, weigh the good, the bad and the ugly, keep
          the three cards that matter most, write, and take it to class.
        </p>
        <div className="mt-4 text-muted-foreground">
          <Badge>Case study</Badge> <Badge>Web</Badge> <Badge>AI-assisted prototyping</Badge>{' '}
          <Badge>Rebuilt and shipped</Badge>
        </div>
        <p className="mt-6">
          <a
            href={LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Open the live prototype
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>
      </div>

      {/* At a glance */}
      <section aria-labelledby="glance-heading" className="mb-12">
        <h2 id="glance-heading" className="sr-only">At a glance</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Built for Lesson 5.1 of Adelaide University&apos;s AI common core course, Responsible
          AI: Bridging Ethics, Education and Industry. No login,
          no account and no stored data: students use it, finish their thinking and export
          their work. The activity is pitched at about 15 to 20 minutes.
        </p>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground mb-1">Outcome</dt>
            <dd className="font-medium">
              Concept, structure and content approved by the academic lead. Handed to the media
              team in March 2026 with the codebase, a scoping specification and a plain-language
              brief. Rebuilt by Media Production and embedded in the course for 2026 Semester 2,
              where its PDF output feeds the workshop and the student ePortfolio.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Role</dt>
            <dd className="font-medium">
              Product owner, learning designer and builder. I set the pedagogy, wrote and
              structured the content model, directed every iteration and wrote the handover.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Approach</dt>
            <dd className="font-medium">
              Prompt-driven build in Lovable, reviewed with the academic team between rounds.
              Static, curated content; no AI calls at runtime.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Tools</dt>
            <dd className="font-medium">
              Lovable, React, TypeScript, Vite, Framer Motion. Plus Jakarta Sans and DM Sans.
            </dd>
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
            <div className="cs-callout">
              <p className="text-foreground/80">
                <strong>Problem:</strong> The workshop only works if students arrive having
                already thought about how AI affects one part of society, with evidence they
                chose themselves. Given a reading list or a comparison table, students skim,
                collect everything and write thin reflections, often with the help of the very
                tools the lesson is about.
              </p>
              <p className="text-foreground/80 mt-3">
                <strong>Design challenge:</strong> How might a five-minute tool force a real
                choice, scaffold honest writing, and hand the student a document to bring to
                class, without storing a single thing about them?
              </p>
            </div>
            <p className="text-foreground/80 mt-4">
              The lesson materials also carried a specific requirement: students should
              recognise their own reliance on AI tools in preparing for the workshop. That
              requirement shaped the final step of the tool.
            </p>
          </section>

          <section id="role" className="cs-section">
            <h2 className="cs-h2">My role</h2>
            <p className="text-foreground/80">
              I owned the tool end to end: the pedagogical sequence, the good, bad and ugly
              framing, the content model for impact cards and library references, the reflection
              prompts and sentence starters, the export, the visual direction and the handover
              package. I built it in Lovable rather than designing it in Figma first, so the
              working prototype was the thing reviewed with the academic lead at each round.
            </p>
            <p className="text-foreground/80 mt-4">
              The academic lead for Lesson 5.1 reviewed the concept, structure and content and
              approved the MVP as the baseline for the finished product.
            </p>
          </section>

          <section id="flow" className="cs-section">
            <h2 className="cs-h2">The four steps</h2>
            <ol className="list-decimal list-outside pl-5 space-y-4 text-foreground/80">
              <li>
                <strong>Welcome.</strong> A short introduction that sets the purpose of the
                activity and what the student will produce.
              </li>
              <li>
                <strong>Choose a theme.</strong> One of five societal themes, each colour-coded
                with its own icon and a short description: health, wellbeing and human support;
                environment and sustainability; law, governance and rights; society, culture and
                creativity; work, labour and the economy. Students are told to pick the theme
                closest to their degree or career interest. The next step stays locked until a
                theme is chosen.
              </li>
              <li>
                <strong>Explore.</strong> A set of impact cards for the chosen theme, each
                labelled as the good (a positive impact), the bad (a risk or challenge) or the
                ugly (a deeper systemic concern). Each card has a summary, detail, a real-world
                example and a discussion question. Students open cards and save the three that
                matter most to them. The reflect step stays locked until three are saved. A
                library drawer holds 36 curated references, searchable and filterable by
                category, for those who want to go deeper.
              </li>
              <li>
                <strong>Reflect.</strong> With the three saved cards as prompts, students write a
                utopian scenario, a dystopian scenario, the ethical questions they want to raise
                and a short reflection on their own use of AI in preparing for the workshop. They
                copy the responses to the clipboard or print the page to a branded PDF.
              </li>
            </ol>
            <p className="text-foreground/80 mt-4">
              A step indicator shows progress and allows going back. Nothing is saved between
              visits, by design.
            </p>
          </section>

          <section id="evolution" className="cs-section">
            <h2 className="cs-h2">How it evolved</h2>
            <p className="text-foreground/80">
              The earliest traceable request in the build was to update a cost in a table. The
              tool did not start as an explorer. It started as a conventional content page with
              a comparison table, and morphed in four moves.
            </p>
            <ul className="list-disc list-outside pl-5 mt-4 space-y-3 text-foreground/80">
              <li>
                <strong>From table to cards.</strong> A comparison table suits analysts, not
                undergraduates being asked to feel the stakes. The good, bad and ugly cards are
                the descendants of that table: the same data shape with a different affordance.
              </li>
              <li>
                <strong>From browsing to a guided wizard.</strong> The four-step flow is a
                pedagogical scaffold laid over what was originally &ldquo;look at the
                data&rdquo;. Every student now sees the same sequence.
              </li>
              <li>
                <strong>From exploration to an assessment-ready output.</strong> The reflection
                step and the PDF export turned a reference into something that produces a
                deliverable aligned to the lesson.
              </li>
              <li>
                <strong>From an app to a handover package.</strong> The last arc was the scoping
                specification, the README, the project brief and a post-build review, which
                reframed the codebase as an artefact to transfer to another team.
              </li>
            </ul>
          </section>

          <section id="decisions" className="cs-section">
            <h2 className="cs-h2">Design decisions</h2>
            <ul className="list-disc list-outside pl-5 space-y-4 text-foreground/80">
              <li>
                <strong>A linear wizard instead of filters.</strong> A table invites sort and
                filter controls. The wizard trades power-user flexibility for a guaranteed
                sequence: welcome, exactly one theme, explore within it, reflect.
              </li>
              <li>
                <strong>Save exactly three.</strong> Earlier versions allowed unlimited saves and
                students hoarded. The cap is one line of logic with pedagogical consequences: it
                forces a judgement about what matters most.
              </li>
              <li>
                <strong>Prescriptive prompts and sentence starters.</strong> Unscaffolded
                reflection produced thin or borrowed writing. The reflection step now asks
                specific questions in a specific order, including the one about the
                student&apos;s own AI use.
              </li>
              <li>
                <strong>Depth available, not imposed.</strong> The library drawer keeps the
                curated references one click away without putting them in the main path.
              </li>
              <li>
                <strong>Native print, not a PDF library.</strong> Export uses the browser&apos;s
                own print function with dedicated print styles, and student-typed text is
                HTML-escaped before it reaches the print template. Less control over the PDF,
                no third-party dependency and no injection surface.
              </li>
              <li>
                <strong>Restrained visuals.</strong> Plus Jakarta Sans headings, DM Sans body, a
                subtle gradient with a dot grid, green, amber and red for the three categories, a
                distinct accent per theme, and understated motion. It has to sit comfortably
                inside a university course, not compete with it.
              </li>
            </ul>
          </section>

          <section id="cut" className="cs-section">
            <h2 className="cs-h2">What was cut</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                <strong>The comparison table.</strong> Replaced wholesale by the card grid.
              </li>
              <li>
                <strong>Cross-theme connections.</strong> A component that let students see how
                their theme intersects with the other four was built, then left out of the main
                flow. It competed with the &ldquo;pick one theme, go deep&rdquo; pedagogy for the
                student&apos;s attention.
              </li>
              <li>
                <strong>Persistent saving and accounts.</strong> Rejected on privacy grounds.
                Storing student reflections, even locally, creates obligations an MVP cannot
                meet.
              </li>
              <li>
                <strong>Third-party PDF libraries.</strong> Tried and abandoned for the native
                print pipeline, for the reasons above.
              </li>
              <li>
                <strong>Unlimited saves.</strong> Replaced by the three-card cap.
              </li>
            </ul>
          </section>

          <section id="governance" className="cs-section">
            <h2 className="cs-h2">Governance and guardrails</h2>
            <p className="text-foreground/80">
              Despite the name, the tool makes no AI calls at runtime. All content is curated
              static data that the institution can review, version and approve once, and the
              runtime behaviour is fully deterministic. The other guardrails follow from that.
            </p>
            <ul className="list-disc list-outside pl-5 mt-4 space-y-3 text-foreground/80">
              <li>
                <strong>Nothing stored.</strong> No backend, no database, no authentication.
                Session state is ephemeral, so the tool cannot retain student work or
                identifiers. There is nothing to breach because there is nothing kept.
              </li>
              <li>
                <strong>Human judgement stays human.</strong> The tool structures, sequences and
                presents. It does not generate, grade or critique a student&apos;s writing, never
                says which framing is correct, and has no submission endpoint. The student carries
                the PDF into class and the tutor assesses it.
              </li>
              <li>
                <strong>Content changes are reviewed.</strong> New impact cards are added by
                editing the data files, not by any ingestion pipeline. A person reads every line a
                student will see.
              </li>
            </ul>
          </section>

          <section id="handover" className="cs-section">
            <h2 className="cs-h2">Handover to the media team</h2>
            <p className="text-foreground/80">
              Once the academic lead approved the MVP, I prepared the handover: a scoping
              specification covering the data model, application state, every component and its
              behaviour, interaction patterns, visual design tokens and a recommended approach
              for recreating the tool in any stack; a rewritten README; and a plain-language
              project brief for the media team that frames the MVP as the benchmark for the
              finished product and asks for their recommendation on approach rather than
              prescribing one.
            </p>
            <p className="text-foreground/80 mt-4">
              The dataset was documented for export: around 50 impact cards across the five
              themes and 36 library references, both plain arrays that map cleanly to a database
              or a content management system if a future version needs one.
            </p>
            <p className="text-foreground/80 mt-4">
              The brief was deliberately collegial. The receiving team can reproduce the tool at
              a higher level of polish or improve on it in ways I had not considered, and the
              handover says so.
            </p>
          </section>

          <section id="media-team" className="cs-section">
            <h2 className="cs-h2">Working with the media team</h2>
            <p className="text-foreground/80">
              The explorer was tracked as a custom interactive task for the course on the
              division&apos;s Monday.com board, in the same ticket as the Big List of Tools, and
              both are marked done. The brief asked the media team for their recommendation on
              approach rather than prescribing one, and the questions that came back during the
              rebuild were about content logic and placement, not about what the tool was for.
              That is the test of a handover: the receiving team should be arguing about
              details, not reconstructing intent.
            </p>
            <figure className="mt-6">
              <div className="relative aspect-[1570/109] rounded-lg border border-border overflow-hidden bg-muted">
                <Image
                  src="/images/big-list-of-tools/media-team-board.png"
                  alt="Two rows from the media team's task board: AI and Society Explorer and Big list of AI tools, both for the Responsible AI course, task type Custom Interactives, status Done, role assignment Media Team"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              <figcaption className="text-xs text-muted-foreground mt-2">
                Both interactives on the media team&apos;s board for the course, marked done.
              </figcaption>
            </figure>
          </section>

          <section id="production" className="cs-section">
            <h2 className="cs-h2">From prototype to production</h2>
            <p className="text-foreground/80">
              Media Production rebuilt the explorer as a route in the same Vue interactives
              bundle as the Big List of Tools and embedded it by iframe in the course page
              &ldquo;5.1 The good, bad, and ugly of AI&rdquo; in Module 2, Topic 5. The topic
              overview lists it as a preparation task, the page tells students to keep the PDF
              for the workshop and their ePortfolio, and a downloadable PDF version of the
              explorer sits directly under the embed as an alternative format.
            </p>
            <p className="text-foreground/80 mt-4">
              The rebuild kept the pedagogy intact: the same five themes, the good, bad and ugly
              tabs, cards that open to a full detail with a &ldquo;why it matters&rdquo; note,
              a save counter and a reflect button that stays disabled until three cards are
              saved, four written reflections, a references panel in the theme header and a PDF
              export. The team restyled it to sit inside the course and set a fixed iframe
              height.
            </p>
            <p className="text-foreground/80 mt-4">
              Two things in the production version are worth a follow-up with the team: the
              intro copy uses em dashes against house style, and the bookmark buttons on each
              card had no accessible name when I checked, which matters because saving three
              cards gates the activity.
            </p>
          </section>

          <section id="learned" className="cs-section">
            <h2 className="cs-h2">What I learned</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                Students given infinite choice skim. Constraints like one theme and three cards
                are where the thinking happens.
              </li>
              <li>
                Good content does not produce reflection by itself. The prompts are the product.
              </li>
              <li>
                The artefact a student needs to bring to class matters more than what they see
                on screen. Design the export early.
              </li>
              <li>
                A prototype has a second audience: the team that inherits it. Writing the
                specification and brief was as much a design task as the interface.
              </li>
            </ul>
          </section>

          <section id="next" className="cs-section">
            <h2 className="cs-h2">What I would do differently</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                Remove the unused cross-theme and navigation components from the repository
                before handover instead of leaving them as dead code for the next team to find.
              </li>
              <li>
                Test the reflection prompts with a small group of students before the academic
                review, so the approval rests on observed writing as well as expert judgement.
              </li>
              <li>
                Run an accessibility pass on the wizard early: keyboard order through the step
                indicator, card dialogs and the library drawer, and the colour-only distinction
                between good, bad and ugly.
              </li>
              <li>
                Give the mobile layout the same attention as desktop, rather than assuming where
                students will open it.
              </li>
            </ul>
          </section>

          <section id="screens" className="cs-section">
            <h2 className="cs-h2">Screens</h2>
            <p className="text-foreground/80 mb-4">
              Top row: the Lovable prototype. Bottom row: the production interactive embedded in
              the Canvas course, December 2026.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  src: '/images/ai-society-explorer/prototype-theme.jpg',
                  alt: 'Prototype theme step: a four-step indicator (Welcome, Theme, Explore, Reflect), a Full Library button, the heading Choose your theme and five theme cards with icons: Health, Wellbeing and Human Support; Environment and Sustainability; Law, Governance and Rights; Society, Culture and Creativity; Work, Labour and the Economy',
                },
                {
                  src: '/images/ai-society-explorer/prototype-explore.jpg',
                  alt: 'Prototype explore step for the theme Work, Labour and the Economy: tabs for The Good, The Bad and The Ugly, an instruction to open at least three cards, and three Good cards titled Productivity and focus, Levelling the field and Open innovation',
                },
                {
                  src: '/images/ai-society-explorer/production-explore.jpg',
                  alt: 'Production explore step for Health, Wellbeing and Human Support: a Change theme link, References and 0 of 3 saved buttons, Good, Bad and Ugly tabs, four Good cards with Read more links, and a disabled Reflect on my findings button with the note Save 3 more cards to continue',
                },
                {
                  src: '/images/ai-society-explorer/production-card.jpg',
                  alt: 'Production card detail dialog for Reducing routine burdens: the full description, a Why it matters note reading Professionals entered their fields to help people, not to do paperwork, and a Save this card button',
                },
              ].map((s) => (
                <figure
                  key={s.src}
                  className="relative aspect-[4/5] rounded-2xl border border-border bg-muted overflow-hidden"
                >
                  <Image src={s.src} alt={s.alt} fill className="object-cover object-top" sizes="(max-width: 1024px) 50vw, 33vw" />
                </figure>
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
                <p className="text-muted-foreground">
                  Workshop preparation for Lesson 5.1 of the AI common core course at Adelaide
                  University.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Platform</h3>
                <p className="text-muted-foreground">
                  Single-page web app, responsive but designed desktop first. Branded PDF export
                  through the browser&apos;s print function.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Status</h3>
                <p className="text-muted-foreground">
                  Approved by the academic lead and handed to the media team in March 2026.
                  Rebuilt by Media Production and live in the course on Canvas, 2026 Semester 2.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Content</h3>
                <p className="text-muted-foreground">
                  Five themes, around 50 impact cards labelled good, bad or ugly, 36 curated
                  library references.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Links</h3>
                <p className="text-muted-foreground">
                  <a
                    href={LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    societal-ai-journey.lovable.app
                  </a>
                  , the Lovable prototype. The production version sits inside the Canvas course
                  and needs a student or staff login. The repository is private.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <ScrollToTopButton />
    </CaseStudyLayout>
  );
}
