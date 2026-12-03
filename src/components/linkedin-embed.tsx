import linkedinPosts from "@/data/linkedin-posts.json";

export type LinkedInPost = {
  /** Full LinkedIn URN, including its type prefix — e.g. "urn:li:share:123" or "urn:li:ugcPost:123". */
  urn: string;
  /** Natural height of this embed in px. LinkedIn sizes each post differently and cannot resize itself cross-origin, so it is stored per post. */
  height: number;
  /** Accessible name for the iframe. */
  title: string;
};

export const linkedInPosts = linkedinPosts as LinkedInPost[];

/**
 * A single embedded LinkedIn post.
 *
 * LinkedIn ships these at a fixed 504px wide. The wrapper caps the card at that
 * width but lets it shrink below it, so narrow viewports scale the embed down
 * instead of pushing the page sideways.
 *
 * The muted background is only a placeholder while the frame lazy-loads;
 * LinkedIn draws its own bordered card, so this adds no border of its own.
 */
export function LinkedInEmbed({ post }: { post: LinkedInPost }) {
  return (
    <div className="w-full max-w-[504px]">
      <iframe
        src={`https://www.linkedin.com/embed/feed/update/${post.urn}?collapsed=1`}
        title={post.title}
        loading="lazy"
        allowFullScreen
        style={{ height: post.height }}
        className="w-full block rounded-sm bg-muted/20"
      />
    </div>
  );
}
