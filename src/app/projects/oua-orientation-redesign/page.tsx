
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { ProjectNavigation } from '@/components/project-navigation';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { CaseStudyLayout } from '@/components/case-study-layout';
import { CaseStudyTOC } from '@/components/case-study-toc';
import { CaseStudyHeader } from '@/components/case-study-header';

const galleryImages = [
    { src: 'https://i.imgur.com/ypMmfTs.png', alt: 'Overview of redesigned OUA orientation sequence pages', title: 'Redesigned orientation overview' },
    { src: 'https://i.imgur.com/gWovhCt.png', alt: 'Critique of current OUA orientation sequences', title: 'Original orientation critique' },
    { src: 'https://i.imgur.com/2CoZxAy.png', alt: 'Requirements scoped for Students as Partners', title: 'Scope for Students as Partners' },
    { src: 'https://i.imgur.com/c8GRodH.png', alt: 'Workshop preparation plan and materials', title: 'Workshop planning' },
    { src: 'https://i.imgur.com/BtiAQZB.png', alt: 'Workshop running live on Zoom', title: 'Live Zoom workshop' },
    { src: 'https://i.imgur.com/ACo8ze0.jpeg', alt: 'Miro board with interactive activities', title: 'Miro activity board' },
    { src: 'https://i.imgur.com/9vtA4bH.jpeg', alt: 'Overview of student feedback captured in Miro', title: 'Student feedback in Miro' },
    { src: 'https://i.imgur.com/o4fCNH3.png', alt: "Sinead's insights", title: "Sinead's insights" },
    { src: 'https://i.imgur.com/bREUY4l.jpeg', alt: "Rich's insights", title: "Rich's insights" },
    { src: 'https://i.imgur.com/HlRj5Iv.jpeg', alt: 'Collaborative synthesis', title: 'Collaborative synthesis' },
    { src: 'https://i.imgur.com/8X3YxWz.png', alt: 'Iteration 1', title: 'Iteration 1' },
    { src: 'https://i.imgur.com/7gGaVp3.png', alt: 'Iteration 2', title: 'Iteration 2' },
    { src: 'https://i.imgur.com/VdUgOHi.png', alt: 'Iteration 3', title: 'Iteration 3' },
    { src: 'https://i.imgur.com/IqwFbZm.png', alt: 'Iteration 4', title: 'Iteration 4' },
];

export default function OuaOrientationRedesignPage() {
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleNext = useCallback(() => {
    setSelectedIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    setOpen(true);
  };
  
  const findImageIndex = (src: string) => galleryImages.findIndex(img => img.src === src);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (!open) return;
        if (e.key === 'ArrowRight') {
            handleNext();
        } else if (e.key === 'ArrowLeft') {
            handlePrev();
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, handleNext, handlePrev]);

  return (
    <CaseStudyLayout>
      <CaseStudyHeader slug="oua-orientation-redesign" />
      <ProjectNavigation 
          prevProject={{slug: 'communication-styles-quiz'}}
          nextProject={{slug: 'ppd-course-design'}}
      />
      <header className="mb-12">
        <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-strong mb-8">
            <Image
                src="https://i.imgur.com/rTxUJR9.jpeg"
                alt="Overview of redesigned OUA orientation sequence pages"
                fill
                priority
                className="object-cover"
                data-ai-hint="learning design process"
            />
        </div>
        <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold font-headline text-primary dark:text-primary-foreground mb-2">
              Redesigning Course Orientation (OUA)
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              A ground-up rethink of the OUA orientation sequence: evaluate the current experience, co-design with students, prototype in Figma, and iterate from real feedback. Outcomes: clearer home/orientation hub, streamlined navigation, stronger wayfinding (cue boxes), and an implementation blueprint for the media/LMS teams.
            </p>
        </div>
      </header>
      
      <div className="grid lg:grid-cols-4 gap-12">
        <aside className="hidden lg:block lg:col-span-1">
          <CaseStudyTOC items={[
            { href: '#overview', label: 'Overview' },
            { href: '#plan_methods', label: 'Plan & methods' },
            { href: '#phase1', label: 'Phase 1 — Evaluation' },
            { href: '#collab_figma', label: 'Collaborative design (Figma)' },
            { href: '#phase2', label: 'Phase 2 — Student engagement' },
            { href: '#phase3', label: 'Phase 3 — Workshop development' },
            { href: '#workshop_action', label: 'Workshop in action' },
            { href: '#phase4', label: 'Phase 4 — Synthesis & decisions' },
            { href: '#wireframes', label: 'Wireframes & implementation notes' },
            { href: '#iterations', label: 'Iterations beyond the workshop' },
            { href: '#assessments_modules', label: 'Assessment overview & module pages' },
            { href: '#learnings', label: 'Learnings & acknowledgements' },
            { href: '#gallery', label: 'Gallery' },
            { href: '#references', label: 'References' },
          ]} />
        </aside>

        <main className="lg:col-span-2 space-y-12">
            <section id="overview">
                <h2 className="cs-h2">Overview</h2>
                <Image src="https://i.imgur.com/ypMmfTs.png" alt="Overview of redesigned OUA orientation sequence pages" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/ypMmfTs.png'))} />
                <div className="cs-callout"><p className="text-foreground/80 mt-4">When I joined the Online Programs Team, one of my first tasks was to re-imagine orientation for OUA students. Guided by my manager Tim and working closely with my colleague Sinead, we audited existing orientation patterns across courses, then shaped a version that fits OUA learners: informative, engaging, and easy to navigate online.</p></div>
            </section>
            <section id="plan_methods" className="cs-section">
                <h2 className="cs-h2">Plan & methods</h2>
                <h3 className="font-semibold text-lg mb-2">Plan</h3>
                <ol className="list-decimal list-outside space-y-2 pl-5 text-foreground/80">
                    <li>Phase 1 — Evaluation: Critique the current orientation sequence and its fitness for OUA students.</li>
                    <li>Phase 2 — Student engagement: Form a Students as Partners focus group.</li>
                    <li>Phase 3 — Workshop development & facilitation: Build a Miro-based session and run it on Zoom.</li>
                    <li>Phase 4 — Data synthesis & iteration: Turn insights into prototypes, then refine.</li>
                    <li>Phase 5 — Implementation & review: Hand off clear specs; establish a feedback loop.</li>
                </ol>
                <h3 className="font-semibold text-lg mt-4 mb-2">Methodologies & Tools</h3>
                <p className="text-foreground/80">Surveys, Focus group (Students as Partners), Miro, Jira, Canvas LMS, Zoom, Google Docs/Forms.</p>
            </section>
            <section id="phase1" className="cs-section">
                <h2 className="cs-h2">Phase 1 — Evaluation</h2>
                <p className="text-foreground/80">Current OUA MyUni Orientation (critique)</p>
                <Image src="https://i.imgur.com/gWovhCt.png" alt="Critique of current OUA orientation sequences" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/gWovhCt.png'))} />
                <p className="text-foreground/80 mt-4">Sinead produced a detailed review covering copy, videos, visuals, HTML, and Google comment threads. Together we captured strengths, gaps, and actionable fixes—becoming the foundation for our redesign plan.</p>
                <h3 className="font-semibold text-lg mt-4 mb-2">Ideas for iteration</h3>
                <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80">
                    <li>Calendar buttons for iCal/Outlook/Gmail to add dates easily</li>
                    <li>Printable tutorial schedule</li>
                    <li>UoA logo in the top-left for trust and recognition</li>
                    <li>Auto-closing accordions to keep focus</li>
                    <li>Interactive "Meet the team" with wave/tap reveals and comment bubbles</li>
                </ul>
            </section>
            <section id="collab_figma" className="cs-section">
                <h2 className="cs-h2">Collaborative design (Figma)</h2>
                <p className="text-foreground/80 mb-4">We explored sequence and layout options together and individually in Figma, aligning with the UoA Style Guide for consistency and accessibility.</p>
                <div className="aspect-video">
                  <iframe title="Figma file: orientation workshop before and after" style={{border: '1px solid rgba(0,0,0,.1)'}} width="800" height="450" src="https://embed.figma.com/design/nj2YTaMyxgCvazvW3qTcnj/Orientation-Workshop-before-and-after?node-id=0-1&embed-host=share" allowFullScreen className="w-full h-full rounded-lg"></iframe>
                </div>
            </section>
            <section id="phase2" className="cs-section">
                <h2 className="cs-h2">Phase 2 — Student engagement</h2>
                <Image src="https://i.imgur.com/2CoZxAy.png" alt="Requirements scoped for Students as Partners" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/2CoZxAy.png'))} />
                <p className="text-foreground/80 mt-4">We scoped collaboration with a Students as Partners cohort reflecting our OUA audience to ground decisions in authentic needs and expectations.</p>
            </section>
            <section id="phase3" className="cs-section">
                <h2 className="cs-h2">Phase 3 — Workshop development & facilitation</h2>
                 <Image src="https://i.imgur.com/c8GRodH.png" alt="Workshop preparation plan and materials" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/c8GRodH.png'))} />
                <p className="text-foreground/80 mt-4">We prepared pre-workshop quizzes, a facilitator script, and a Miro activity board stored in a shared drive. Activities included:</p>
                <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80 mt-4">
                    <li>Orientation feedback (sticky notes + arrows + emoji reactions)</li>
                    <li>Pit stop Q&A</li>
                    <li>Card sort of orientation pages for logic and flow</li>
                    <li>Workshop feedback via emoji + comments</li>
                </ul>
                 <Image src="https://i.imgur.com/BtiAQZB.png" alt="Workshop running live on Zoom" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/BtiAQZB.png'))} />
            </section>
            <section id="workshop_action" className="cs-section">
                <h2 className="cs-h2">Workshop in action</h2>
                <Image src="https://i.imgur.com/ACo8ze0.jpeg" alt="Miro board with interactive activities" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/ACo8ze0.jpeg'))} />
                <Image src="https://i.imgur.com/9vtA4bH.jpeg" alt="Overview of student feedback captured in Miro" width={800} height={450} className="mt-4 rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/9vtA4bH.jpeg'))} />
                <p className="text-foreground/80 mt-4">Nine students joined online. Keeping cameras on helped sustain engagement and let us read reactions in real time.</p>
            </section>
            <section id="phase4" className="cs-section">
              <h2 className="cs-h2">Phase 4 — Data synthesis & design decisions</h2>
              <div className="space-y-4 my-4">
                  <Image src="https://i.imgur.com/o4fCNH3.png" alt="Sinead's insights" width={800} height={450} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/o4fCNH3.png'))} />
                  <Image src="https://i.imgur.com/bREUY4l.jpeg" alt="Rich's insights" width={800} height={450} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/bREUY4l.jpeg'))} />
                  <Image src="https://i.imgur.com/HlRj5Iv.jpeg" alt="Collaborative synthesis" width={800} height={450} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/HlRj5Iv.jpeg'))} />
              </div>
              <h3 className="font-semibold text-lg mt-4 mb-2">Key takeaways from students</h3>
              <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80">
                  <li>Welcome video works — keep it.</li>
                  <li>Simplify the home/orientation page — remove module boxes; streamline the start.</li>
                  <li>Prioritise critical links at the top (orientation, modules, assignment help).</li>
                  <li>Make important help persistent on the home hub.</li>
                  <li>Headings & typography need stronger hierarchy; rename "About this Course" → "Orientation".</li>
                  <li>Clarify academic conventions (e.g., referencing) up front.</li>
              </ul>
              <h3 className="font-semibold text-lg mt-4 mb-2">Decisions</h3>
              <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80">
                  <li>Retain the welcome video.</li>
                  <li>Restructure the home page as a central hub beyond day one.</li>
                  <li>Elevate critical links above the fold.</li>
                  <li>Use clearer heading weights and labels.</li>
                  <li>Surface academic expectations on the home page.</li>
              </ul>
            </section>
            <section id="wireframes" className="cs-section">
              <h2 className="cs-h2">Wireframes & implementation notes</h2>
              <p className="text-foreground/80 mb-4">We translated insights into Figma wireframes and handed a precise implementation brief to the media/LMS teams (MyUni). Sinead's Google Sheets framework helped us turn free-form feedback into clear, testable requirements.</p>
              <div className="aspect-video">
                <iframe title="Figma file: proposed new orientation" style={{border: '1px solid rgba(0, 0, 0, 0.1)'}} width="800" height="450" src="https://embed.figma.com/design/F476boAOQLIeuZ2HbbBNH2/Proposed-new-Orientation--post-workshop-?node-id=0-1&embed-host=share" allowFullScreen className="w-full h-full rounded-lg"></iframe>
              </div>
            </section>
            <section id="iterations" className="cs-section">
                <h2 className="cs-h2">Iterations beyond the workshop</h2>
                <p className="text-foreground/80 mb-4">The work continued—technology and policy shifted, so did the UX. We introduced cue boxes, refined assessment timelines, and explored ChatGPT integration for targeted student support.</p>
                <div className="iphone-row">
                    <Image src="https://i.imgur.com/8X3YxWz.png" alt="Iteration 1" width={200} height={400} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/8X3YxWz.png'))} />
                    <Image src="https://i.imgur.com/7gGaVp3.png" alt="Iteration 2" width={200} height={400} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/7gGaVp3.png'))} />
                    <Image src="https://i.imgur.com/VdUgOHi.png" alt="Iteration 3" width={200} height={400} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/VdUgOHi.png'))} />
                    <Image src="https://i.imgur.com/IqwFbZm.png" alt="Iteration 4" width={200} height={400} className="rounded-lg shadow-md cursor-pointer" onClick={() => handleImageClick(findImageIndex('https://i.imgur.com/IqwFbZm.png'))} />
                </div>
            </section>
            <section id="assessments_modules" className="cs-section">
              <h2 className="cs-h2">Assessment overview & module pages</h2>
              <h3 className="font-semibold text-lg mb-2">Assessment overview</h3>
              <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80">
                  <li>Direction & cue boxes standardised to the UoA style guide</li>
                  <li>Timeline evolved from coloured placeholders to an editable table</li>
                  <li>Academic integrity overview (thanks, Dani)</li>
              </ul>
               <h3 className="font-semibold text-lg mt-4 mb-2">Welcome to Module pages</h3>
              <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80">
                  <li>Replaced old support boxes with targeted cue boxes (thanks, Alexis)</li>
                  <li>Cleaner, less cluttered entry experience</li>
              </ul>
            </section>
            <section id="learnings" className="cs-section">
              <h2 className="cs-h2">Learnings, appreciation & reflection</h2>
              <p className="text-foreground/80">This project was an exercise in iterative design (Buxton, 2007), grounded in a students-as-partners approach (Healey et al., 2016) and guided by principles of simplicity (Hick's Law, 2007) and user-centred thinking (Norman, 2013). The feedback loops informed every enhancement, and the partnership with students provided an evidence base that elevated the final experience. It proved that virtual environments can foster deep, meaningful collaboration—a learning that now informs my entire design practice. I am particularly grateful to my colleague Sinead, whose expertise and collaborative spirit were invaluable, and to Marziah for her crucial role in organising student engagement. My thanks also go to the Media team, Learning Designers, and Digital Education Officers whose collective efforts were pivotal to the project's success.</p>
            </section>
             <section id="references" className="cs-section">
                <h2 className="cs-h2">References</h2>
                <ul className="list-disc list-outside space-y-2 pl-5 text-foreground/80 text-sm">
                  <li>Buxton, B. (2007). <em>Sketching User Experiences</em>. Morgan Kaufmann.</li>
                  <li>Goodman, E., Kuniavsky, M., & Moed, A. (2012). <em>Observing the User Experience</em>. Elsevier.</li>
                  <li>Healey, M., Flint, A., & Harrington, K. (2016). Students as partners… <em>Teaching & Learning Inquiry, 4</em>(2).</li>
                  <li>McLeod, S. (2007). Hick's Law. <em>Simply Psychology</em>.</li>
                  <li>Norman, D. (2013). <em>The Design of Everyday Things (rev.)</em>. Basic Books.</li>
                </ul>
            </section>

        </main>
        
        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Quick facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div>
                    <h3 className="font-semibold mb-1">Scope</h3>
                    <p className="text-muted-foreground">A ground-up rethink of the OUA orientation sequence: evaluate the current experience, co-design with students, prototype in Figma, and iterate from real feedback. Outcomes: clearer home/orientation hub, streamlined navigation, stronger wayfinding (cue boxes), and an implementation blueprint for the media/LMS teams.</p>
                </div>
                <Separator />
                 <div>
                    <h3 className="font-semibold mb-1">Timeline</h3>
                    <p className="text-muted-foreground">August 2021 to October 2021 (8 Weeks)</p>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold mb-1">Team</h3>
                     <p className="text-muted-foreground">Tim Klapdor (Manager), Sinead O'Brien (Colleague)</p>
                </div>
                <Separator />
                 <div>
                    <h3 className="font-semibold mb-1">Tools</h3>
                     <p className="text-muted-foreground">Miro, Jira, Canvas LMS, Zoom, Google Docs/Forms, Figma</p>
                </div>
            </CardContent>
          </Card>
        </aside>
      </div>

       <section id="gallery" className="mt-16">
            <h3 className="cs-h2 text-center">Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryImages.map((img, index) => (
                <div key={index} className="group relative cursor-pointer aspect-video rounded-md overflow-hidden shadow-medium transition-transform hover:scale-105"
                     onClick={() => handleImageClick(index)}>
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-center text-sm">{img.title}</p>
                  </div>
                </div>
              ))}
            </div>
       </section>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-5xl p-0 bg-transparent border-none shadow-none">
              <div className="relative aspect-video">
                <Image 
                  src={galleryImages[selectedIndex].src} 
                  alt={galleryImages[selectedIndex].alt} 
                  fill
                  className="rounded-lg object-contain"
                />
              </div>
              <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 hover:bg-black/75 text-white" onClick={handlePrev}>
                  <ArrowLeft className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 hover:bg-black/75 text-white" onClick={handleNext}>
                  <ArrowRight className="h-6 w-6" />
              </Button>
          </DialogContent>
        </Dialog>

      <Card className="mt-24 text-center p-8 md:p-12">
        <h2 className="cs-h2">Interested in improving online learning experiences?</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">I can walk you through the research artefacts and testing process on request.</p>
        <Button asChild>
            <Link href="/contact">Contact me</Link>
        </Button>
      </Card>
      <ScrollToTopButton />
    </CaseStudyLayout>
  );
}
