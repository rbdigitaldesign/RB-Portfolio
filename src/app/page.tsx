import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, ExternalLink, Award } from "lucide-react";
import { CredentialsStrip } from "@/components/credentials-strip";
import projectsData from "@/data/projects.json";
import { FEATURED_SLUGS } from "@/data/featured";
import { HowIWork } from "@/components/how-i-work";
import { getAllPosts } from "@/lib/content";
import type { Project } from "@/lib/types";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HeroParallax } from "@/components/hero-parallax";
import { LinkedInEmbed, linkedInPosts } from "@/components/linkedin-embed";

export const revalidate = 86400; // Rebuild at most once per day

function getFeaturedProjects(projects: Project[]): Project[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  return FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (p): p is Project => !!p && (!p.status || p.status === "published"),
  );
}

export default function Home() {
  const allProjects = projectsData as Project[];
  const featuredProjects = getFeaturedProjects(allProjects);

  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div>
      {/* ── Hero (parallax) ───────────────────────────────────────── */}
      <HeroParallax>
        <div />
        <div className="max-w-7xl w-full mx-auto">
          <p
            className="text-sm font-medium text-white/80 uppercase tracking-widest mb-8"
            style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}
          >
            Product, UX and learning design. Adelaide, Australia
          </p>
          <h1
            className="max-w-5xl font-headline font-semibold tracking-tight text-white"
            style={{
              fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
              lineHeight: 1.03,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            Designing digital experiences
            <br />
            people can actually use.
          </h1>
          <div className="mt-10 flex flex-wrap gap-6 items-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-white text-neutral-900 px-6 py-3 text-sm font-medium hover:bg-neutral-100 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
            >
              View selected work <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <div
              className="flex flex-wrap gap-x-5 gap-y-1 text-base font-medium text-white/90"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
            >
              <span>15+ years across tech, UX and learning</span>
              <span className="hidden sm:inline">·</span>
              <a
                href="https://www.advance-he.ac.uk/fellowship"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Award size={14} className="text-amber-300" />
                FHEA <ExternalLink size={10} className="opacity-60" />
              </a>
              <span className="hidden sm:inline">·</span>
              <span>Adelaide University</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl w-full mx-auto flex items-center gap-2 text-white/30 text-xs">
          <ChevronDown size={15} className="animate-bounce" />
          <span>Scroll</span>
        </div>
      </HeroParallax>

      {/* ── Selected Work ─────────────────────────────────────────── */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Selected work
            </h2>
            <Link
              href="/projects"
              className="text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1"
            >
              All projects <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        {featuredProjects.map((project, i) => (
          <ScrollReveal key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="group block border-t border-border hover:bg-muted/20 transition-colors"
            >
              <div className="max-w-7xl mx-auto px-6 md:px-16 py-10 md:py-14 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                {/* Image — alternates side on desktop */}
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-muted rounded-sm ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  {project.coverImage && (
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                {/* Text */}
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <span className="text-xs font-mono text-muted-foreground mb-4 block">
                    0{i + 1}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-headline font-semibold leading-snug group-hover:text-accent transition-colors mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                    {project.summary}
                  </p>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm mb-5">
                    <dt className="text-muted-foreground">Role</dt>
                    <dd className="text-foreground">{project.role}</dd>
                    {project.platform && (
                      <>
                        <dt className="text-muted-foreground">Platform</dt>
                        <dd className="text-foreground">{project.platform}</dd>
                      </>
                    )}
                  </dl>
                  {project.methods && project.methods.length > 0 && (
                    <ul
                      className="flex flex-wrap gap-2 mb-6 list-none m-0 p-0"
                      aria-label="Methods"
                    >
                      {project.methods.slice(0, 3).map((method) => (
                        <li
                          key={method}
                          className="text-xs text-muted-foreground border border-border px-2 py-0.5 rounded-sm"
                        >
                          {method}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                    Read case study <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </section>

      {/* ── How I work ────────────────────────────────────────────── */}
      <HowIWork />

      {/* ── Credentials strip ─────────────────────────────────────── */}
      <CredentialsStrip />

      {/* ── About ─────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-20 grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-stretch">
            {/* Circular profile photo */}
            <div className="flex items-center justify-center">
              <div className="relative aspect-square w-full rounded-full overflow-hidden ring-4 ring-border">
                <Image
                  src="/profile.jpg"
                  alt="Rich Bartlett"
                  fill
                  className="object-cover object-center"
                  style={{ objectPosition: "50% 30%" }}
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-6">
                About
              </p>
              <p className="font-headline text-3xl md:text-4xl font-semibold leading-snug mb-6">
                I build bridges between learning theory and user-centred design.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Fellow of the Higher Education Academy (
                <a
                  href="https://www.advance-he.ac.uk/fellowship"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-2 hover:text-accent transition-colors"
                >
                  FHEA
                </a>
                ). 15+ years across Australia's tech and education sectors.
                Currently designing engaging online courses at Adelaide
                University.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Outside of that, I consult on UX and product design, helping
                teams build things that are both useful and genuinely enjoyable
                to use.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
              >
                More about me <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Recent Writing ────────────────────────────────────────── */}
      {recentPosts.length > 0 && (
        <ScrollReveal>
          <section className="max-w-7xl mx-auto px-6 md:px-16 py-20">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Recent writing
              </h2>
              <Link
                href="/blog"
                className="text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1"
              >
                All posts <ArrowRight size={12} />
              </Link>
            </div>

            {/* One list for every viewport, so assistive tech and reader mode see each post once */}
            <ul className="divide-y divide-border list-none m-0 p-0">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col md:flex-row md:items-baseline gap-2 md:gap-10 py-6 md:py-7 hover:bg-muted/20 -mx-6 px-6 transition-colors"
                  >
                    <span className="text-sm font-mono text-muted-foreground whitespace-nowrap md:w-10 shrink-0">
                      {new Date(post.date).getFullYear()}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="font-headline font-semibold text-lg md:text-xl group-hover:text-accent transition-colors leading-snug block">
                        {post.title}
                      </span>
                      <span className="text-sm text-muted-foreground mt-1 block line-clamp-2 md:line-clamp-1">
                        {post.summary}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="hidden md:block text-muted-foreground/30 group-hover:text-accent transition-colors shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>
      )}

      {/* ── From LinkedIn ─────────────────────────────────────────── */}
      {linkedInPosts.length > 0 && (
        <ScrollReveal>
          <section className="border-t border-border">
            <div className="max-w-7xl mx-auto px-6 md:px-16 py-20">
              <div className="flex items-baseline justify-between mb-12">
                <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  From LinkedIn
                </h2>
                <a
                  href="https://www.linkedin.com/in/richbart11/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1"
                >
                  Follow along <ExternalLink size={12} />
                </a>
              </div>

              <ul className="grid gap-8 lg:grid-cols-2 list-none m-0 p-0 justify-items-center lg:justify-items-start">
                {linkedInPosts.map((post) => (
                  <li
                    key={post.urn}
                    className="w-full flex justify-center lg:justify-start"
                  >
                    <LinkedInEmbed post={post} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
}
