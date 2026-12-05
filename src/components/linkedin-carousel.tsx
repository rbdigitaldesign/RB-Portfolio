"use client";

import { ExternalLink } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { LinkedInEmbed, type LinkedInPost } from "@/components/linkedin-embed";

/**
 * Horizontal carousel of embedded LinkedIn posts.
 *
 * Slides are deliberately narrower than the viewport so the next card always
 * peeks: that signals there is more to scroll, and it leaves a strip of the
 * track that is draggable. Dragging across a card itself does not work, because
 * the LinkedIn iframe swallows pointer events before Embla sees them, so the
 * arrows and arrow-key support are the primary controls, not a nicety.
 */
export function LinkedInCarousel({ posts }: { posts: LinkedInPost[] }) {
  if (posts.length === 0) return null;

  // Every slot in the row is as tall as the tallest post, and each card sits
  // at the bottom of its slot, so the row's lower edge is straight. LinkedIn
  // draws each card at its own height inside an iframe that cannot resize to
  // cross-origin content: stretching the shorter iframes to match would only
  // paint empty space under their cards, which is what made the row look ragged.
  const rowHeight = Math.max(...posts.map((p) => p.height));

  return (
    <Carousel
      opts={{ align: "start", containScroll: "trimSnaps" }}
      className="w-full"
      aria-label="Recent LinkedIn posts"
      // shadcn's Carousel puts its arrow-key handler and role="region" on this
      // div but gives it no tabIndex, so the region can never take focus and the
      // keys never fire. Making it focusable is what the roledescription implies,
      // and it matters here: a LinkedIn iframe swallows pointer events, so drag
      // is unavailable and keyboard is a primary control rather than a fallback.
      tabIndex={0}
    >
      <div className="flex items-baseline justify-between gap-4 mb-12">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          From LinkedIn
        </h2>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://www.linkedin.com/in/richbart11/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1"
          >
            Follow along <ExternalLink size={12} />
          </a>
          <div className="flex items-center gap-2">
            <CarouselPrevious className="static translate-x-0 translate-y-0 h-8 w-8" />
            <CarouselNext className="static translate-x-0 translate-y-0 h-8 w-8" />
          </div>
        </div>
      </div>

      <CarouselContent>
        {posts.map((post) => (
          <CarouselItem key={post.urn} className="basis-[88%] md:basis-[520px]">
            <div
              className="w-full max-w-[504px] flex flex-col justify-end"
              style={{ minHeight: rowHeight }}
            >
              <LinkedInEmbed post={post} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
