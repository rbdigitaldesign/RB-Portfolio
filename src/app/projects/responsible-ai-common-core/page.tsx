import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowRight } from 'lucide-react';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { ProjectNavigation } from '@/components/project-navigation';
import { CaseStudyLayout } from '@/components/case-study-layout';
import { CaseStudyTOC } from '@/components/case-study-toc';
import { CaseStudyHeader } from '@/components/case-study-header';

export const metadata: Metadata = {
  title: 'Responsible AI common core: project entry',
  description:
    'Learning design and three AI-built interactive prototypes for Responsible AI: Bridging Ethics, Education and Industry, the university-wide AI literacy course at Adelaide University.',
};

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'role', label: 'My role' },
  { id: 'interactives', label: 'Three interactive prototypes' },
  { id: 'outcome', label: 'Outcome' },
];

// TODO (Rich to confirm): exact course dates, Rich's formal title on the
// course team, the enrolment figure's reference date, and whether Curriculum
// Lab was also rebuilt by Media Production.
const INTERACTIVES = [
  {
    title: 'The Big List of Tools',
    href: '/projects/big-list-of-tools',
    summary:
      'An explorer that shows students how AI tools support their study and daily life. Built in Lovable, handed to Media Production, rebuilt and embedded in the Canvas course.',
  },
  {
    title: 'AI and Society Explorer',
    href: '/projects/ai-society-explorer',
    summary:
      'A four-step workshop preparation tool for Lesson 5.1. Built in Lovable, approved by the academic lead, rebuilt by Media Production and embedded in Canvas.',
  },
  {
    title: 'Curriculum Lab',
    href: '/projects/au-course-development#courses',
    summary:
      'A real-time facilitation tool for the Week 3 discussion task: tutors assign questions to numbered tables, push them live and share QR codes. Built in Lovable with React and Supabase.',
  },
];

/**
 * Short project entry for the AI common core course. It exists so the course
 * and its three interactives are findable as one piece of work; the two
 * Lovable prototypes have their own full case studies.
 */
export default function ResponsibleAiCommonCorePage() {
  return (
    <CaseStudyLayout>
      <CaseStudyHeader slug="responsible-ai-common-core" />
      <ProjectNavigation
        prevProject={{ slug: 'rps-pod-battle' }}
        nextProject={{ slug: 'big-list-of-tools' }}
      />

      <div className="text-center mb-12">
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Responsible AI: Bridging Ethics, Education and Industry is Adelaide University&apos;s AI
          common core, a shared AI literacy course taken by students across every discipline. I
          worked on it as a learning designer and built three interactive tools for it with AI
          prototyping tools, two of which the media team rebuilt for production.
        </p>
        <div className="mt-4 text-muted-foreground">
          <Badge>Project entry</Badge> <Badge>Canvas LMS</Badge>{' '}
          <Badge>AI-assisted prototyping</Badge> <Badge>Higher education</Badge>
        </div>
      </div>

      {/* At a glance */}
      <section aria-labelledby="glance-heading" className="mb-12">
        <h2 id="glance-heading" className="sr-only">At a glance</h2>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground mb-1">Course</dt>
            <dd className="font-medium">
              Responsible AI: Bridging Ethics, Education and Industry (CORE_X005), the AI common
              core at Adelaide University.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Scale</dt>
            <dd className="font-medium">University-wide, with more than 400 enrolments.</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Role</dt>
            <dd className="font-medium">
              Learning designer on the course team. Product owner, designer and builder of three
              interactive prototypes.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Tools</dt>
            <dd className="font-medium">Canvas LMS, Lovable, React, TypeScript, Supabase.</dd>
          </div>
        </dl>
      </section>

      <div className="grid lg:grid-cols-4 gap-12">
        <aside className="hidden lg:block lg:col-span-1">
          <CaseStudyTOC items={SECTIONS.map((s) => ({ href: `#${s.id}`, label: s.label }))} />
        </aside>

        <main className="lg:col-span-2 space-y-12">
          <section id="overview" className="cs-section">
            <h2 className="cs-h2">Overview</h2>
            <p className="text-foreground/80">
              The AI common core gives every student at Adelaide University a shared grounding in
              what AI is, where it helps, where it harms and how to use it responsibly. Because
              the cohort spans all disciplines, the course leans on activities that work for a
              first-year nursing student as well as a final-year computer science student: guided
              exploration, structured discussion and reflection rather than technical exercises.
            </p>
            <p className="text-foreground/80 mt-3">
              It sits within the wider{' '}
              <Link href="/projects/au-course-development" className="underline underline-offset-4 hover:text-accent">
                Adelaide University course development
              </Link>{' '}
              programme, where it is one of 18 courses I contributed to.
            </p>
          </section>

          <section id="role" className="cs-section">
            <h2 className="cs-h2">My role</h2>
            <p className="text-foreground/80">
              As a learning designer I worked with the academic team on the course&apos;s learning
              activities. Where an activity needed more than a Canvas page could offer, I scoped
              and built a working prototype myself, tested it in use, documented it and handed it
              to the media team to rebuild for production.
            </p>
          </section>

          <section id="interactives" className="cs-section">
            <h2 className="cs-h2">Three interactive prototypes</h2>
            <p className="text-foreground/80 mb-6">
              Each tool started as a brief, became a working build within hours in Lovable, then
              was shaped by using it and reviewing it with the academic lead.
            </p>
            <ul className="grid gap-4 sm:grid-cols-1 list-none m-0 p-0">
              {INTERACTIVES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group block border border-border rounded-sm p-5 hover:border-foreground transition-colors"
                  >
                    <h3 className="font-headline font-semibold text-lg leading-snug mb-2 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.summary}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                      {item.href.startsWith('/projects/au-course') ? 'See it in the AU showcase' : 'Read the case study'}
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="outcome" className="cs-section">
            <h2 className="cs-h2">Outcome</h2>
            <p className="text-foreground/80">
              The Big List of Tools and the AI and Society Explorer were rebuilt by Media
              Production and are embedded in the Canvas course. Curriculum Lab supports the Week 3
              discussion task in large workshops. The pattern, prototype fast, test in use, hand
              over with documentation, is now how I approach interactive learning activities.
            </p>
          </section>
        </main>

        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Quick facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <h3 className="font-semibold mb-1">Course code</h3>
                <p className="text-muted-foreground">CORE_X005</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Audience</h3>
                <p className="text-muted-foreground">All disciplines, 400+ enrolments</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Interactives</h3>
                <p className="text-muted-foreground">
                  Three AI-built prototypes, two rebuilt for production by Media Production
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Access</h3>
                <p className="text-muted-foreground">
                  The course lives in Canvas and needs a student or staff login. The two Lovable
                  prototypes are linked from their case studies.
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
