import { AlertTriangle } from 'lucide-react';

/**
 * Visible draft marker for content that still needs to be confirmed or written.
 * Every TodoNote is listed in the handover summary. Remove the note once the
 * surrounding content is final. The pull request stays in draft while any remain.
 */
export function TodoNote({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="my-4 flex gap-3 rounded-sm border border-amber-400 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-100"
    >
      <AlertTriangle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
      <p>
        <strong className="font-semibold">TODO: </strong>
        {children}
      </p>
    </div>
  );
}
