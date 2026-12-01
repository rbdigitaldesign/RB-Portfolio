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

export const metadata: Metadata = {
  title: 'Portrait Pals: case study',
  description:
    'A private, consent-first photo app for childcare centres. Educators capture the day, families get their own child\'s timeline, and the software enforces who may be photographed. In trial at an Adelaide centre from October 2026.',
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
 * Everything here was checked against the Portrait Pals repository
 * (README, docs/, shared/, supabase/migrations, the educator session deck and
 * the pre-launch review of 26 September 2026), not written from memory.
 * The trial centre is deliberately not named: the trial agreement requires
 * the centre's written consent before either party publishes anything about
 * its use of the platform.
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
          A private, consent-first photo app for early childhood centres. Educators capture the
          day on a shared device, each family sees only their own child&apos;s timeline, and the
          software itself decides who may be in a photo.
        </p>
        <div className="mt-4 text-muted-foreground">
          <Badge>Case study</Badge> <Badge>Mobile</Badge> <Badge>AI-assisted build</Badge>{' '}
          <Badge>Live trial</Badge>
        </div>
      </div>

      {/* At a glance */}
      <section aria-labelledby="glance-heading" className="mb-12">
        <h2 id="glance-heading" className="sr-only">At a glance</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Side project turned real product. A ten-week unpaid trial with real families at a
          community children&apos;s centre in Adelaide, under a signed service agreement and with
          insurance in force. The centre is not named here: the agreement requires its written
          consent for any public case study, and that has not yet been sought.
        </p>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground mb-1">Outcome</dt>
            <dd className="font-medium">
              Shipped and in daily use by educators and families since 1 October 2026. Trial runs
              to 10 December 2026 against six measures agreed with the centre in writing (go-live
              plan and service agreement).
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Role</dt>
            <dd className="font-medium">
              Founder, product designer and front-end builder. A co-developer owns security and
              the database.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Timeframe</dt>
            <dd className="font-medium">
              April 2026 to now. Prototype April to June, backend June to September, trial from
              1 October 2026.
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-1">Tools</dt>
            <dd className="font-medium">
              React, Vite, Tailwind, Supabase (Postgres, row-level security, Storage, Edge
              Functions, pg_cron), Vercel, Web Push, Resend, Vitest, GitHub Actions, Claude Code.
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
                <strong>Problem:</strong> Childcare centres share children&apos;s photos through
                Facebook groups, WhatsApp threads and printed daily sheets. None of those can
                enforce consent, none keep the photos in Australia, and none give a family a way
                to revisit their own child&apos;s moments later. The emerging answer in the
                sector has been to take fewer photos: backs of heads, crowd shots, or none at
                all. Safer, and families lose something real.
              </p>
              <p className="text-foreground/80 mt-3">
                <strong>Design challenge:</strong> How might a centre give each family more of
                their child&apos;s day, with their friends in it, while making it impossible to
                photograph a child whose family has not said yes?
              </p>
            </div>
            <p className="text-foreground/80 mt-4">
              It started personally. My daughter started at the centre at fifteen months, and
              the scrapbook the educators made for her is one of the most precious things we
              own. The only thing wrong with it is that paper tears, photos fade, and there is
              only so much room on a page. Portrait Pals is not a replacement for that
              scrapbook. It is more of it, from a child&apos;s very first day.
            </p>
            <p className="text-foreground/80 mt-4">
              It mattered enough to build because the alternative being adopted is to stop. A
              signature in a folder cannot stop a photo travelling once it is public, so centres
              and schools are pulling photos down. A closed network where consent is a property
              of the software, not of a form, is the only version of &ldquo;more photos&rdquo;
              a committee responsible for other people&apos;s children can say yes to.
            </p>
          </section>

          <section id="role" className="cs-section">
            <h2 className="cs-h2">My role</h2>
            <p className="text-foreground/80">
              I own the product end to end: the problem framing, every screen and flow, the
              wording families and educators read, the front-end build, the training materials,
              the trial agreement and insurance, the go-live plan and the day-to-day relationship
              with the centre. I also wrote the baseline survey and the measures the trial is
              judged against.
            </p>
            <p className="text-foreground/80 mt-4">
              Once there was a working prototype I brought in a co-developer, Craig, a friend
              with a software background, to own what I should not be trusted with alone:
              security, the database, row-level security policies and the production setup. He
              verified centre isolation and storage access before launch and reviews anything
              that touches a child&apos;s data. The boundary is simple: if a parent or educator
              can see it, it is mine; if it decides who can read a row, it is his, and we both
              read each other&apos;s work.
            </p>
            <p className="text-foreground/80 mt-4">
              The centre&apos;s director took it to the management committee, answered the hard
              questions and put his name behind someone else&apos;s idea. The trial exists
              because of that.
            </p>
          </section>

          <section id="users" className="cs-section">
            <h2 className="cs-h2">Users</h2>
            <p className="text-foreground/80">Three roles, used in three different settings.</p>
            <ul className="list-disc list-outside pl-5 mt-3 space-y-2 text-foreground/80">
              <li>
                <strong>Educators</strong> use a shared centre tablet during a working day, often
                outdoors, with children around them. They pick their own name on the device, take
                and tag photos, add a line about what happened, and hand the device on. No
                individual email accounts: every action is recorded against the educator
                selected on the device.
              </li>
              <li>
                <strong>Parents and carers</strong> use their own phones, with the app added to
                the home screen. They see a private timeline of their own child, the friends
                they are photographed with, a slideshow, and a daily notification at pick-up time.
                They can delete any photo of their child instantly.
              </li>
              <li>
                <strong>The centre admin</strong> (the director and one other staff member)
                invites families, sees onboarding status, consent states and metrics, reviews
                the audit trail, and handles deletion requests and safety concerns.
              </li>
            </ul>
            <p className="text-foreground/80 mt-4">
              The trial is at one centre and the rollout was staged by design: educators first
              for a few days so the first parents opened a timeline with photos in it, then a
              small group of families, then the whole centre from 14 October. Participation is voluntary
              and each family signs a versioned waiver before giving in-app consent. Family
              numbers are the centre&apos;s to share, not mine, so they are not published here.
            </p>
          </section>

          <section id="research" className="cs-section">
            <h2 className="cs-h2">Research</h2>
            <p className="text-foreground/80">
              This was not a research-first project. The problem came from being a parent at the
              centre, and the first prototype was built to show the committee what the
              experience would feel like before anyone agreed to a trial. The research that
              shaped the product came from three places.
            </p>
            <h3 className="cs-h3 mt-6">A before-and-after survey, written to be fair</h3>
            <p className="text-foreground/80">
              Five multiple-choice questions, asked once at the end of onboarding and repeated
              word for word at the end of the trial. The value is entirely in the comparison, so
              the wording is versioned and stored with every response. Two rules shaped it. Every
              question has to leave room to move in both directions, which ruled out asking how
              comfortable families are with photos at all (they answer that seconds after signing
              a consent form). And no question may read as a complaint about the centre: parents
              answer while the centre is standing behind the trial, so the questions ask what the
              photos show and what the parent feels, never how well anyone is doing their job.
            </p>
            <h3 className="cs-h3 mt-6">Measures agreed before week one</h3>
            <p className="text-foreground/80">
              Six measures were agreed with the centre in writing before the trial started:
              photos per child per week and whether week eight holds up against week one; photo
              quality as the proportion a parent would keep; parent engagement; educator minutes
              per day at weeks one and eight; educator experience at weeks one, five and ten; and
              parent attitudes to privacy and sharing, from the survey above. Two more are
              tracked privately: consent friction (how many invited parents finish onboarding and
              how long it takes), and whether the app replaces anything or just adds to the
              educators&apos; day. Willingness to pay is deliberately not a trial measure.
            </p>
            <h3 className="cs-h3 mt-6">Training as a usability test</h3>
            <p className="text-foreground/80">
              The educator session on 14 September 2026 (19 slides, on the actual centre device,
              every educator capturing and tagging one photo, then trying to tag a child whose
              family had declined) doubled as the first observed use. It is also where the
              laminated quick-start card came from: the deck is forgotten by week two, the card
              near the device is not. In-app feedback runs through a &ldquo;Flag an issue&rdquo;
              button that files a GitHub issue directly, so what educators and parents hit during
              the trial is the research now.
            </p>
          </section>

          <section id="flows" className="cs-section">
            <h2 className="cs-h2">Key flows</h2>

            <h3 className="cs-h3">Starting a shift</h3>
            <p className="text-foreground/80">
              The tablet is shared, so the first screen asks who is using it. Tap your name,
              then your room. Every photo records who took it, and an inactivity timer switches
              the device back to the picker after two minutes so a photo is never credited to
              the wrong person. The end-of-shift action is &ldquo;Switch educator&rdquo;, not
              &ldquo;log out&rdquo;, because nobody should have to sign in on a shared device.
            </p>
            <figure className="my-6">
              <Image
                src="/images/portrait-pals/educator-picker.jpg"
                alt="An educator holding a phone showing the Portrait Pals picker screen, which asks who is using this device and lists staff names"
                width={1200}
                height={1697}
                className="rounded-2xl border border-border w-full max-w-sm mx-auto"
                sizes="(max-width: 640px) 100vw, 384px"
              />
              <figcaption className="text-sm text-muted-foreground mt-2 text-center">
                The picker: a shared device starts by asking who you are.
              </figcaption>
            </figure>

            <h3 className="cs-h3 mt-8">Capture, tag, save</h3>
            <p className="text-foreground/80">
              Shoot, tag the children, pick an event (birthday, day out, milestone, special
              event, family), say what happened. Each child tile carries a consent dot and a text
              label: teal for approved, amber for awaiting consent, rose for no photos. A rose
              child cannot be saved in a photo at all and the app asks for a retake. An amber
              child can be photographed so the moment is not lost, but the photo is held off every
              screen until their family finishes consenting, and deleted outright if they never
              do. Photos are resized to 800 pixels and re-encoded before upload, which keeps them
              small and strips location data. A sideways shot is saved upright.
            </p>

            <h3 className="cs-h3 mt-8">Onboarding a family</h3>
            <p className="text-foreground/80">
              Admin invites a parent by email. The parent sets a password, signs the trial
              waiver (versioned, with the version stored against the signature), gives consent
              for their child, answers the five baseline questions and turns on notifications.
              A second parent invited later gets the children the first one set up.
              A parent who stops part way is sent back to finish, not restarted.
            </p>

            <h3 className="cs-h3 mt-8">The parent timeline</h3>
            <p className="text-foreground/80">
              Chronological moments, each with up to several photos, the children in it, the
              event and the educator&apos;s note. Filters by friend and by event. A slideshow
              with a scrubber to jump through time. Rather than a push for every photo, families
              get one notification at 4:30pm on days their child had new photos. Two later
              additions sit behind per-centre switches and were tried at the demo centre first:
              an 8pm top-up for photos saved after the digest, and &ldquo;kind words&rdquo;, where
              starring a photo sends the educator who took it a quiet note the next morning.
            </p>

            <h3 className="cs-h3 mt-8">The communication book</h3>
            <p className="text-foreground/80">
              Educators asked for something the trial plan had not anticipated: the centre still
              prints photos for the physical daily sheets. So educators choose two photos, tap
              Print, and their phone&apos;s own print screen comes up with a single dashed line
              marked &ldquo;Cut here only&rdquo;. Built in September, before the trial started,
              because the educators asked.
            </p>

            <h3 className="cs-h3 mt-8">Admin, deletion and safety</h3>
            <p className="text-foreground/80">
              Metrics, onboarding status, children and rooms, review of deletions and concerns,
              and a full audit trail. A parent&apos;s deletion is instant and permanent. A
              safety concern raised in the app goes to the centre&apos;s nominated notifiers,
              and any photo held for a concern is destroyed by an hourly scheduled sweep once the
              hold ends. Erasing a family keeps a de-identified record that consent existed, so
              the centre can still show it had permission after the people are gone.
            </p>
            <figure className="my-6">
              <Image
                src="/images/portrait-pals/admin-metrics.jpg"
                alt="A tablet on a children's table beside a xylophone and tambourine, showing the Portrait Pals admin metrics screen with counts of children, families onboarded, portraits and downloads"
                width={1200}
                height={800}
                className="rounded-2xl border border-border w-full"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
              <figcaption className="text-sm text-muted-foreground mt-2 text-center">
                The admin metrics tab on a tablet. Demo data, not the trial centre.
              </figcaption>
            </figure>
          </section>

          <section id="decisions" className="cs-section">
            <h2 className="cs-h2">Design decisions</h2>
            <ol className="space-y-5 text-foreground/80">
              <li>
                <strong>Consent is enforced by the software, not by a form.</strong> Chosen: a
                child&apos;s consent state is checked at the moment of tagging and again by the
                database before a photo is saved or shown. Rejected: a signed form in a folder
                with educators trusted to remember. A folder cannot stop a photo travelling, and
                a committee responsible for other people&apos;s children needs the guarantee to be
                mechanical. The insurer asked about it too.
              </li>
              <li>
                <strong>Awaiting-consent children can be photographed, held, not blocked.</strong>{' '}
                Chosen: tag them, hold the photo off every screen until the family consents, and
                delete it after 14 days if they never do. Rejected: block the tag like a declined
                child. Blocking meant a child was left out of a group photo for the crime of
                their parent not having finished sign-up yet, and the moment was gone for good.
              </li>
              <li>
                <strong>One notification a day, not one per photo.</strong> Chosen: a single
                digest at 4:30pm centre-local time on days with new photos, deduplicated per
                parent, with an evening top-up added during the trial. Rejected: a push on every capture. An educator
                saving eight photos from painting would have produced eight pings, and the
                app would have felt like the social media it exists to replace. The digest is a
                small end-of-day ritual instead.
              </li>
              <li>
                <strong>Named profiles on a shared device, not individual educator logins.</strong>{' '}
                Chosen: a picker, attribution of every action to the selected name, and a
                two-minute inactivity switch. Rejected: email and password per educator. On a
                working floor with a child on one hip, a sign-in is a reason not to take the
                photo. The known weakness is that anyone at the device can pick any name, which
                is acceptable for a trial with a small team and gets a per-educator PIN before a
                second centre.
              </li>
              <li>
                <strong>Collect month and year of birth, not the date.</strong> Chosen: enough to
                show &ldquo;Maggie (2y 11m)&rdquo; on a moment and move children between rooms as
                they age. Rejected: a full date of birth. The app does not need it, and under
                the Privacy Act every field held is a field that must be protected and
                justified. The same thinking removed location data, advertising IDs and any
                biometric processing from the product entirely.
              </li>
              <li>
                <strong>New features go to a fictional demo centre first.</strong> Chosen: every
                change that alters what families or educators see ships behind a per-centre
                switch, off by default, and is tried at a demo centre with invented children
                before it is switched on for the trial centre. Rejected: ship to everyone at once.
                The trial centre and the demo share one deployment, so without the switch a
                Tuesday experiment would reach real families on Tuesday.
              </li>
            </ol>
          </section>

          <section id="accessibility" className="cs-section">
            <h2 className="cs-h2">Accessibility and privacy</h2>
            <h3 className="cs-h3">Accessibility</h3>
            <p className="text-foreground/80">
              Portrait Pals has not had a formal WCAG 2.1 AA audit, and I would rather say that
              than imply one. What is in place: consent states are never colour alone, each dot
              has a text label (&ldquo;Awaiting consent&rdquo;, &ldquo;No photos&rdquo;).
              Icon-only controls carry labels for screen readers (96 across the app at the time
              of writing). The stylesheet honours the reduced-motion preference for its
              animations. The laminated quick-start card and the deck were checked against the
              code so that what an educator reads on the wall matches what the screen says.
            </p>
            <p className="text-foreground/80 mt-4">
              The next step on this list is an axe pass over every screen and a session with a
              screen reader on the parent timeline, which is the flow a vision-impaired parent
              would live in.
            </p>
            <h3 className="cs-h3 mt-6">Privacy and children&apos;s data</h3>
            <ul className="list-disc list-outside pl-5 mt-2 space-y-2 text-foreground/80">
              <li>
                Photos and children&apos;s records live in Supabase&apos;s Sydney region and never
                leave Australia. The only data processed overseas is a parent&apos;s name and email
                for sending invitations, and the policy says so.
              </li>
              <li>
                Every table is protected by row-level security, and photo storage follows the
                same permission model, so a parent can only ever read a photo their own child is
                in. The co-developer verified both before launch, and a support access register
                records every time either of us reaches the centre&apos;s data outside the app.
              </li>
              <li>
                A parent can delete any photo of their child instantly, with no review. Erasure
                of a family completes within 30 days at the outside, including operational
                backups, and leaves only a de-identified record that consent existed.
              </li>
              <li>
                Downloads are watermarked and recorded. Every capture, view, download, approval
                and deletion is in an audit trail the centre can read. Error reports reach us with
                no child names and no photos in them.
              </li>
              <li>
                No selling, no advertising profiling, no AI training on photos, no facial
                recognition, ever. Those are commitments in the privacy policy and in the service
                agreement, and the privacy policy and terms render from one shared source on both
                the app and the public site so they cannot drift apart.
              </li>
              <li>
                Admin accounts enrol two-factor authentication, and a 26 September pre-launch
                review found the database rule enforcing it covered only app-level admins, not
                centre admins. That was closed before the first family was invited.
              </li>
            </ul>
          </section>

          <section id="ai" className="cs-section">
            <h2 className="cs-h2">AI in the build workflow</h2>
            <p className="text-foreground/80">
              Most of the code was written with Claude Code, in cloud sessions I directed and
              reviewed. The repository carries a working-notes file that every session reads
              first, with the house rules that experience taught: features go to the demo centre
              first, a migration in the repository does nothing until it is run, documents that
              render in two places must come from one source, and check every claim against the
              code before writing it down. Automation runs on Claude too: a GitHub Action posts
              a plain-English digest of merged work to Slack three times a day, and the
              &ldquo;Flag an issue&rdquo; button turns in-app feedback into labelled GitHub issues
              without anyone retyping it.
            </p>
            <p className="text-foreground/80 mt-4">
              What it got wrong is recorded in the same file so the next session does not
              repeat it. It guessed the consent dots were red, amber and green when they are
              teal, amber and rose, and would have printed that on a laminated card. It called
              the end-of-shift action &ldquo;log out&rdquo; when the button says &ldquo;Switch
              educator&rdquo;. Twice in September it reported something broken when the cause was
              a migration it had written and nobody had run. Each of those is a documentation
              failure as much as a model failure, and each became a rule.
            </p>
            <p className="text-foreground/80 mt-4">
              Review before shipping is split by consequence. I read every sentence a parent or
              educator will see, in the pull request, against the same house style as anything
              printed. Craig reviews anything touching who can read or write a row, and nothing
              that changes the schema reaches the live database until a person runs it
              deliberately. Behind that sit a unit suite (447 tests passing at 1 December 2026)
              and integration tests that check the row-level security policies as a signed-in
              parent, educator and admin would meet them. The pre-launch
              review itself was AI-assisted and read the code at a named commit rather than
              memory, which is how it caught the two-factor gap above.
            </p>
          </section>

          <section id="trial" className="cs-section">
            <h2 className="cs-h2">What happened in the trial</h2>
            <p className="text-foreground/80">
              The trial started on 1 October 2026 and runs for ten weeks to 10 December 2026, so
              the agreed measures have not been read yet. What follows is what the repository and
              the support register record, not a result.
            </p>
            <ul className="list-disc list-outside pl-5 mt-3 space-y-2 text-foreground/80">
              <li>
                <strong>Day one was about phones, not the design.</strong> The first fixes on
                1 October were sideways shots saved the wrong way up on one make of phone, the
                orientation sensor not attaching on another, and a parent sent back through
                sign-up after a password reset. A staged rollout, a few families before the
                whole centre, meant those were fixes, not a reputation.
              </li>
              <li>
                <strong>The centre asked, and the app changed.</strong> Print sheets from a phone
                for the paper communication book (the educators, via the director). A paper
                waiver tick on each child&apos;s tile (the director). Taking a photo no longer
                pre-ticks your children, so a photo of one child is not tagged with both (a
                family). Add brothers and sisters in one go. Each change ships with a
                &ldquo;What&apos;s new&rdquo; note that says who asked.
              </li>
              <li>
                <strong>Notifications were the sore point.</strong> One parent reported not
                getting the 4:30pm digest; the photos had been saved after it ran. That became
                the 8pm top-up. Parents also got a notifications switch in the bell panel and a
                way to send themselves a test.
              </li>
              <li>
                <strong>I removed my own access.</strong> On 6 October I deactivated my devices at
                the centre and retired the test admin account, so that the only people who can
                see the centre&apos;s children in the app are the centre&apos;s staff and the
                families. Support access since then is by SQL, logged in the register the same
                day, with the centre told whenever a person&apos;s account was looked into.
              </li>
              <li>
                <strong>Educators get credit.</strong> Two October additions, both behind a
                per-centre switch and tried at the demo centre first: a family&apos;s photo shows
                who took it, and starring a photo sends that educator a quiet thank-you the next
                morning. Small, and the thing I most want to hear about at the end-of-trial
                review.
              </li>
            </ul>
            <p className="text-foreground/80 mt-4">
              The numbers that matter (photos per child per week, time cost to educators, the
              before-and-after survey) are read with the centre at the end of the trial, and
              published here only with the centre&apos;s agreement.
            </p>
          </section>

          <section id="next" className="cs-section">
            <h2 className="cs-h2">What I would do next</h2>
            <ol className="space-y-4 text-foreground/80">
              <li>
                <strong>Support screens inside the app.</strong> Routine support currently means
                SQL and a register entry. The proposal on file moves it into the app, logged in
                the centre&apos;s own activity tab, so the centre sees it without being told.
                Evidence: thirteen register entries in the first three weeks, most of them reads
                that an admin screen could have answered.
              </li>
              <li>
                <strong>A per-educator PIN before a second centre.</strong> Anyone at the shared
                device can pick any name. Fine for a trial with a known team; not fine at scale.
                Evidence: it is the one known weakness in the attribution chain the audit trail
                depends on.
              </li>
              <li>
                <strong>Make the first load lighter.</strong> The app ships as one 1.7 MB file,
                so every parent downloads the admin charts and slideshow code to see their
                timeline. On a phone at the centre gate on 4G that is a noticeable wait on first
                open. Loading those screens only when visited is a small change with a clear
                payoff. Evidence: the pre-launch review, and the trial&apos;s own notification
                complaints, which are all about the moments a parent opens the app.
              </li>
              <li>
                <strong>An automated end-to-end parent journey</strong> against a separate test
                database. The unit and row-level security suites are solid, but nothing exercises
                invite, waiver, consent, photo, notification and deletion as one path. Evidence:
                the day-one fixes were all things only a real phone, end to end, would have shown.
              </li>
            </ol>
          </section>

          <section id="screens" className="cs-section">
            <h2 className="cs-h2">Screens</h2>
            <p className="text-foreground/80 mb-4">
              From the public marketing site. Demo data with stock photography, not children from
              the trial.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                {
                  src: '/images/portrait-pals/parent-home.jpg',
                  alt: 'Parent timeline home screen: the child\'s name, a Play Timeline button, filters by friend and by event, and the first moment card',
                },
                {
                  src: '/images/portrait-pals/slideshow.jpg',
                  alt: 'Slideshow screen showing moment 7 of 9 with two photos, the three children\'s names and ages, the educator\'s note, speed controls and a timeline scrubber',
                },
                {
                  src: '/images/portrait-pals/moment-photos.jpg',
                  alt: 'A moment with eight photos of children painting, each with a download button',
                },
              ].map((s) => (
                <div
                  key={s.src}
                  className="relative aspect-[9/19.5] rounded-2xl border border-border bg-muted overflow-hidden"
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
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
                <p className="text-muted-foreground">
                  Side project that became a real product. Ten-week unpaid trial at one Adelaide
                  community children&apos;s centre under a signed service agreement.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Platform</h3>
                <p className="text-muted-foreground">
                  Web app installed to the home screen on Android and iOS phones, and on a shared
                  centre tablet. No app store.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Status</h3>
                <p className="text-muted-foreground">
                  In trial, 1 October to 10 December 2026. Free to the centre for the trial and
                  after it.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Scale of the build</h3>
                <p className="text-muted-foreground">
                  Over 1,000 commits and 470 merged pull requests since April 2026. 82 database
                  migrations and 14 server functions. Counts from GitHub, 1 December 2026.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-1">Links</h3>
                <p className="text-muted-foreground">
                  <a
                    href="https://portraitpals.com.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    portraitpals.com.au
                  </a>
                  , the public site. The app and the repository are private.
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
