import { Search, LayoutGrid, Accessibility, Sparkles } from 'lucide-react';

const ITEMS = [
  {
    icon: Search,
    title: 'Discovery and research',
    lines: [
      'I start with interviews, observation and the data already in the system.',
      'The aim is a problem statement the team agrees with before any screens exist.',
    ],
  },
  {
    icon: LayoutGrid,
    title: 'Design systems',
    lines: [
      'I work inside the existing system where there is one and extend it where there is not.',
      'Consistent components keep decisions fast and handover clean.',
    ],
  },
  {
    icon: Accessibility,
    title: 'Accessibility, WCAG 2.2 AA',
    lines: [
      'Contrast, focus states, heading order and keyboard paths are checked as I go, not at the end.',
      'I test with a screen reader and at 200% zoom before calling anything done.',
    ],
  },
  {
    icon: Sparkles,
    title: 'AI-assisted prototyping and handover',
    lines: [
      'I use Claude Code and Lovable to get from idea to working prototype in hours, then test it with real people.',
      'Handover is a working build plus annotated flows, so engineers get behaviour, not just pictures.',
    ],
  },
];

/** Short strip describing working practice. Sits between featured work and the credentials strip. */
export function HowIWork() {
  return (
    <section className="border-b border-border" aria-labelledby="how-i-work-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-20">
        <h2
          id="how-i-work-heading"
          className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-10"
        >
          How I work
        </h2>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 list-none m-0 p-0">
          {ITEMS.map(({ icon: Icon, title, lines }) => (
            <li key={title}>
              <Icon size={22} aria-hidden="true" className="text-accent mb-4" />
              <h3 className="font-headline font-semibold text-lg leading-snug mb-3">{title}</h3>
              {lines.map((line) => (
                <p key={line} className="text-sm text-muted-foreground leading-relaxed">
                  {line}
                </p>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
