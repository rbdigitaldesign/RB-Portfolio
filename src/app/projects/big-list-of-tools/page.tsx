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
  title: 'The Big List of Tools: case study',
  description:
    'A working prototype built in Lovable that helps university students see how AI tools support their study and daily life. Iterated through live use, documented, and handed to the media team for redevelopment.',
};

const LIVE_URL = 'https://biglistoftools.lovable.app/';

const SECTIONS = [
  { id: 'problem', label: 'Problem' },
  { id: 'role', label: 'My role' },
  { id: 'built', label: 'What I built' },
  { id: 'evolution', label: 'How it evolved' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'cut', label: 'What was cut or reversed' },
  { id: 'governance', label: 'Governance and guardrails' },
  { id: 'handover', label: 'Handover to the media team' },
  { id: 'media-team', label: 'Working with the media team' },
  { id: 'production', label: 'From prototype to production' },
  { id: 'learned', label: 'What I learned' },
  { id: 'next', label: 'What I would do differently' },
  { id: 'screens', label: 'Screens' },
];

/**
 * The Big List of Tools case study.
 *
 * Written from the project history and the post-build review of the Lovable
 * prototype. Figures (tool, category, domain and scenario counts) come from the
 * prototype's seed data at the time of handover.
 */
export default function BigListOfToolsPage() {
  return (
    <CaseStudyLayout>
      <CaseStudyHeader slug="big-list-of-tools" />
      <ProjectNavigation
        prevProject={{ slug: 'responsible-ai-common-core' }}
        nextProject={{ slug: 'ai-society-explorer' }}
      />

      <div className="text-center mb-12">
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          An interactive explorer that helps students discover when, why and how AI tools might
          support their study, work, creativity, organisation and everyday life. Built solo in
          Lovable, shaped by using it, documented and handed to the media team, who rebuilt it
          for Adelaide University&apos;s AI common core course, Responsible AI: Bridging Ethics,
          Education and Industry.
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
          The Lovable build was a reference prototype, not a production system. Data lived in the
          client, the admin route was not authenticated and suggestions were not persisted. That
          was a deliberate scope for a build that someone else would re-implement, and they did.
        </p>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground mb-1">Outcome</dt>
            <dd className="font-medium">
              A working prototype covering 48 tools, 14 tool categories, 9 life domains, 7
              guided scenarios and a six-part day-in-the-life view. Handed to the media team
              with a scoping document and a plain-language brief. Rebuilt by Media Production and
              embedded in the AI common core course on Canvas for 2026 Semester 2.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Role</dt>
            <dd className="font-medium">
              Product owner, UX designer and builder. I wrote the briefs, directed every
              iteration, made the design calls and prepared the handover.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Approach</dt>
            <dd className="font-medium">
              Prompt-driven build in Lovable. Look at the live interface, notice where it feels
              confusing or cluttered, redirect the build, repeat.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Tools</dt>
            <dd className="font-medium">Lovable, React, TypeScript, D3.js, React context.</dd>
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
                <strong>Problem:</strong> Students are surrounded by AI tools but have no
                student-centred way to understand which ones matter to them. Lists organised by
                product type assume a student already knows they need a &ldquo;research
                mapping and evidence synthesis tool&rdquo;. They do not. They know they have an
                assignment due and feel overwhelmed.
              </p>
              <p className="text-foreground/80 mt-3">
                <strong>Design challenge:</strong> How might we help students see how AI tools
                support the different parts of their study and life, let them suggest tools we
                have missed, and still keep a human in charge of what appears in a
                student-facing resource?
              </p>
            </div>
            <p className="text-foreground/80 mt-4">
              The first brief was modest: a full-stack prototype called &ldquo;AI tools concept
              map&rdquo;. A radial mind map of AI tools grouped by category, with a public
              &ldquo;suggest a tool&rdquo; form and an admin review step before anything new
              appeared. It was a catalogue, and a good-looking one. The more I used it, the
              clearer it became that a catalogue was the wrong mental model for the people it
              was for.
            </p>
          </section>

          <section id="role" className="cs-section">
            <h2 className="cs-h2">My role</h2>
            <p className="text-foreground/80">
              I owned the product end to end: the original brief, the pivot to a student life
              framing, the information architecture, every round of interface direction, the
              data model for tools, domains, scenarios and impact tags, and the handover
              material. No design files preceded the build. Lovable was the design tool and the
              prototype was the deliverable.
            </p>
            <p className="text-foreground/80 mt-4">
              The build was AI-assisted from the first prompt to the last. My job was the one
              the AI could not do: notice when something looked impressive but was not usable,
              decide what students actually needed, and say no to features that added clutter
              without adding clarity.
            </p>
          </section>

          <section id="built" className="cs-section">
            <h2 className="cs-h2">What I built</h2>
            <p className="text-foreground/80 mb-4">The prototype at handover has two ways in and several ways to narrow.</p>
            <h3 className="cs-h3">Two views of the same data</h3>
            <ul className="list-disc list-outside pl-5 space-y-2 text-foreground/80">
              <li>
                <strong>Interactive map.</strong> A radial concept map with &ldquo;AI tools&rdquo;
                at the centre, a first ring of groups and a second ring of tools. Zoom and pan,
                expand and collapse, click the centre to expand or collapse everything, and a
                toggle between grouping by life domain (default) and by tool category.
              </li>
              <li>
                <strong>The big list.</strong> A plain, sequential list of every tool with its
                description, category and link, for people who do not want a map. Filters and
                map controls hide in this mode on purpose.
              </li>
            </ul>
            <h3 className="cs-h3 mt-6">Guided ways to narrow</h3>
            <ul className="list-disc list-outside pl-5 space-y-2 text-foreground/80">
              <li>
                <strong>Student scenarios.</strong> Preparing for an assignment, managing group
                work, planning a career move, learning a new skill, staying organised this
                semester, creating content or media, handling information overload. Each
                highlights the relevant tools and shows a suggested workflow.
              </li>
              <li>
                <strong>Day in the life.</strong> A timeline from morning through classes, study
                session, group work and personal time to planning tomorrow, highlighting the
                tools that fit each moment.
              </li>
              <li>
                <strong>Impact filters.</strong> Saves time, improves quality, reduces stress,
                supports creativity, improves understanding, automates routine work.
              </li>
              <li>
                <strong>Search.</strong> Autocomplete, enter to commit, a clear button, and a
                result view that shows only the matching tool and its connecting line.
              </li>
            </ul>
            <h3 className="cs-h3 mt-6">Tool detail and contribution</h3>
            <ul className="list-disc list-outside pl-5 space-y-2 text-foreground/80">
              <li>
                <strong>Tool detail panel.</strong> Description, the life domains it supports,
                student examples, impact tags and a link to the genuine website.
              </li>
              <li>
                <strong>Suggest a tool.</strong> A three-step wizard (basics, details, submit)
                with per-step validation, duplicate detection, tappable badges for domains and
                tags, and a success state.
              </li>
              <li>
                <strong>Admin review.</strong> A queue with status filters, accept, reject or
                needs changes, reviewer notes, and a required life domain assignment before a
                suggestion can be accepted.
              </li>
            </ul>
          </section>

          <section id="evolution" className="cs-section">
            <h2 className="cs-h2">How it evolved</h2>
            <p className="text-foreground/80">
              The project moved through four framings. Each one came from using the previous
              version and finding that it answered the wrong question.
            </p>
            <ol className="list-decimal list-outside pl-5 mt-4 space-y-4 text-foreground/80">
              <li>
                <strong>Catalogue.</strong> &ldquo;What AI tools exist?&rdquo; Tools grouped by
                type: generative text, generative image, coding assistants, academic writing,
                research mapping, presentation generation, 3D and design. Useful, visual, and
                organised around products rather than people.
              </li>
              <li>
                <strong>Student life support ecosystem.</strong> &ldquo;How can AI tools support
                students across different parts of their life and learning?&rdquo; Nine life
                domains became the default grouping, from learning and study through to daily
                living and digital skills. A tool can belong to several domains. The original
                categories stayed as an alternative view.
              </li>
              <li>
                <strong>Guided exploration.</strong> &ldquo;What situation are you in?&rdquo;
                Scenarios and the day-in-the-life timeline let students start from a problem
                they recognise instead of a taxonomy they do not.
              </li>
              <li>
                <strong>Escape hatch.</strong> &ldquo;Can I just see the list?&rdquo; The big
                list view acknowledged that a radial map is not everyone&apos;s preferred way to
                read fifty items. The visual direction also matured here: a subtle starfield and
                nebula background with glass panels, kept deliberately short of distracting.
              </li>
            </ol>
          </section>

          <section id="decisions" className="cs-section">
            <h2 className="cs-h2">Design decisions</h2>
            <ul className="list-disc list-outside pl-5 space-y-4 text-foreground/80">
              <li>
                <strong>Collapsed by default.</strong> The fully expanded map looked impressive
                and was unusable: too many nodes, labels and crossing lines on first load. Groups
                now start collapsed, with expand all and collapse all one click away. Progressive
                disclosure over spectacle.
              </li>
              <li>
                <strong>One node per tool, one line per tool.</strong> Tools really do support
                several domains, but drawing every relationship sent lines shooting across the
                map. Each tool is drawn once and connected to a single positioning group, chosen
                to keep the layout balanced. Clarity won over complete graph fidelity, and the
                full domain list lives in the detail panel instead.
              </li>
              <li>
                <strong>Search shows the match, not the neighbourhood.</strong> Early search
                expanded the whole group containing a match. Users expect precision, so search now
                filters to the matching tool and its line, and clearing search also closes the
                detail panel. States that feel connected to the user should reset together.
              </li>
              <li>
                <strong>Keep the centre of the screen sacred.</strong> Panels floating on both
                sides ate the canvas. Everything moved to a single left-aligned stack of
                collapsible panels: exploration controls, tool detail, scenario steps.
              </li>
              <li>
                <strong>Filters must simplify what is visible.</strong> Scenario and timeline
                filters originally changed state in the background without changing the picture.
                They now expand the groups that contain highlighted tools, which works in both
                taxonomies, and connecting lines know which tool they point to so they stay bright
                when that tool is highlighted.
              </li>
              <li>
                <strong>A wizard instead of a form.</strong> The same fields, split into three
                steps with a progress indicator, felt lighter and was more likely to be
                finished.
              </li>
              <li>
                <strong>No hover on mobile.</strong> Tooltips were suppressed on small screens in
                favour of tap to select. Desktop interaction patterns do not scale down.
              </li>
            </ul>
          </section>

          <section id="cut" className="cs-section">
            <h2 className="cs-h2">What was cut or reversed</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                <strong>&ldquo;Student life support&rdquo; as a filter label.</strong> Renamed from
                &ldquo;Impact filters&rdquo;, then renamed back. The new label matched the project
                vibe but stopped describing what the control did.
              </li>
              <li>
                <strong>A long name in the centre node.</strong> &ldquo;Student life support
                ecosystem&rdquo; was conceptually right and too wordy for the anchor of a radial
                map. It went back to &ldquo;AI tools&rdquo;. The framing lives in the surrounding
                interactions instead.
              </li>
              <li>
                <strong>Expanded by default, dual-sided panels, desktop tooltips on mobile.</strong>{' '}
                All tried, all removed, for the reasons above.
              </li>
              <li>
                <strong>Category-only thinking.</strong> Tool categories survived as a secondary
                view and in the list, but stopped being the primary organising idea.
              </li>
            </ul>
          </section>

          <section id="governance" className="cs-section">
            <h2 className="cs-h2">Governance and guardrails</h2>
            <p className="text-foreground/80">
              The prototype contains no live AI generation. Its content is a curated dataset,
              static scenario workflows and student examples, manually submitted suggestions and
              an admin review step. Governance here is about what appears, who decides, and how
              tools are framed for students.
            </p>
            <ul className="list-disc list-outside pl-5 mt-4 space-y-3 text-foreground/80">
              <li>
                <strong>Nothing suggested appears automatically.</strong> Suggestions enter as
                pending. A person accepts, rejects or sends them back, with notes.
              </li>
              <li>
                <strong>Categorisation needs a human.</strong> A suggestion cannot be accepted
                without at least one life domain, because framing a tool for students is a
                pedagogical judgement, not a data entry task.
              </li>
              <li>
                <strong>Honest about its limits.</strong> Validation is client-side, data is not
                persisted, and the admin route carries a visible prototype warning rather than
                pretending to be protected. No student interaction data goes to any AI provider.
              </li>
            </ul>
          </section>

          <section id="handover" className="cs-section">
            <h2 className="cs-h2">Handover to the media team</h2>
            <p className="text-foreground/80">
              The prototype was never meant to be the production platform. Its job was to prove
              the interaction model, the data model and the user experience well enough that a
              development team could rebuild it in the institution&apos;s stack with proper
              authentication, persistence, accessibility and governance.
            </p>
            <p className="text-foreground/80 mt-4">
              To make that possible I prepared a scoping document, a plain-language project
              brief, and handover guidance covering the repository and the live preview, then
              handed the whole thing to the media team in my division for redevelopment. The
              handover also named the open design questions rather than hiding them, in
              particular how a tool that supports several life domains should be placed when it
              can only be shown once, and whether each tool needs an explicit primary domain.
            </p>
            <p className="text-foreground/80 mt-4">
              This is how I think AI-assisted prototyping should be used in a team: the prototype
              gets the hard conversations about scope, behaviour and language out of the way
              before an engineer writes production code.
            </p>
          </section>

          <section id="media-team" className="cs-section">
            <h2 className="cs-h2">Working with the media team</h2>
            <p className="text-foreground/80">
              The rebuild was tracked as a custom interactive task for the course on the
              division&apos;s Monday.com board, alongside the AI and Society Explorer. The
              handover was a conversation, not a drop. In April 2026, while building the list
              view first, the developer on the media team, Aaron, asked the question the
              prototype had left open: a tool such as Gemini sits under daily living on the map
              but is also a learning and study tool, so which domain should it appear in, and
              should each tool have a primary domain so it is never shown twice?
            </p>
            <p className="text-foreground/80 mt-4">
              We worked through it together: the list groups by tool type, the map groups by
              life domain, and both are legitimate views of the same data. The production
              version shows each tool once in each view, and the data carries the full set of
              domains. That is the decision I would have made in the prototype if I had made it
              a human judgement rather than a layout rule, and it is one of the reasons the
              handover documents named it as an open question.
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
              Media Production rebuilt the tool as a Vue single-page application on the
              university&apos;s interactives host and embedded it by iframe in the course page
              &ldquo;What AI tools will we use?&rdquo;, linked from the course home page under
              Getting started. A second page in the course points students to the big list and
              suggests they try a few tools out.
            </p>
            <p className="text-foreground/80 mt-4">
              The production version kept the core of the prototype: a list view and a node-based
              map view, the toggle between tool categories and life domains, text search, the six
              impact tags, the seven student scenarios, and a detail panel with a visit-website
              button, where the tool helps, example uses, impact tags and category. The dataset
              grew to 49 tools and the life domains were consolidated from nine to seven. Product
              analytics were added to the embed.
            </p>
            <p className="text-foreground/80 mt-4">
              Seeing the rebuild confirmed the handover approach. The interaction model and the
              two taxonomies survived intact. The things that changed were the things a
              prototype should leave open: the stack, the hosting, the exact domain list and the
              instrumentation.
            </p>
          </section>

          <section id="learned" className="cs-section">
            <h2 className="cs-h2">What I learned</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                Show enough complexity to reveal that AI tools support many parts of student
                life, but not so much that students get lost in the map.
              </li>
              <li>
                The map is the primary interface, not the only one. Every visualisation needs an
                escape hatch.
              </li>
              <li>
                Two taxonomies means every filter, search and highlight has to work across both,
                or the interface feels broken in one of them.
              </li>
              <li>
                AI accelerates the build. It does not notice that a label stopped describing its
                control, or that an impressive default is unusable. That is the designer&apos;s
                job, and it is most of the job.
              </li>
            </ul>
          </section>

          <section id="next" className="cs-section">
            <h2 className="cs-h2">What I would do differently</h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-foreground/80">
              <li>
                Decide the primary domain for each tool as a human judgement in the data, rather
                than letting the layout algorithm choose where a multi-domain tool sits.
              </li>
              <li>
                Add responsible-use fields to every tool and to the suggestion form: what it is
                useful for, one risk or limitation, and one situation where you would not use it.
              </li>
              <li>
                Run a structured accessibility audit of the map interaction early, including a
                keyboard-only path through expand, select and search, instead of leaving it to
                the production rebuild.
              </li>
              <li>
                Test the scenarios with students before polishing the visuals. The pivot to
                scenarios came from my own use of the prototype, and it should have come from
                theirs.
              </li>
            </ul>
          </section>

          <section id="screens" className="cs-section">
            <h2 className="cs-h2">Screens</h2>
            <p className="text-foreground/80 mb-4">
              The production interactive as embedded in the Canvas course, December 2026. The
              Lovable prototype remains available at the link above.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  src: '/images/big-list-of-tools/production-list.jpg',
                  alt: 'List view of the production interactive: a toolbar with Reset filters, a Tool Categories and Life Domains toggle and a Map view button, above groups such as Generative text tools listing Copilot, ChatGPT, Claude, Gemini and Perplexity AI with one-line descriptions',
                },
                {
                  src: '/images/big-list-of-tools/production-map.jpg',
                  alt: 'Map view of the production interactive: fourteen colour-coded category nodes in a ring, three of them expanded to show their tools fanning out on thin lines, with a Reset view, Tool Categories and Life Domains toggle and List view button above',
                },
              ].map((s) => (
                <figure
                  key={s.src}
                  className="relative aspect-square rounded-2xl border border-border bg-muted overflow-hidden"
                >
                  <Image src={s.src} alt={s.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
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
                  A student-facing resource for the AI common core course at Adelaide
                  University, prototyped to prove the concept before a production build.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Platform</h3>
                <p className="text-muted-foreground">
                  Responsive web app. Desktop-first map with mobile adjustments; list view for
                  everyone.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Status</h3>
                <p className="text-muted-foreground">
                  Prototype handed to the media team. Rebuilt by Media Production and live in
                  the course on Canvas, 2026 Semester 2.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Scale</h3>
                <p className="text-muted-foreground">
                  Prototype: 48 tools, 14 tool categories, 9 life domains, 7 scenarios, 6 impact
                  tags, 6 day-in-the-life segments. Production: 49 tools, 14 categories, 7 life
                  domains.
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
                    biglistoftools.lovable.app
                  </a>
                  , the Lovable prototype. The production version sits inside the Canvas course
                  and needs a student or staff login.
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
