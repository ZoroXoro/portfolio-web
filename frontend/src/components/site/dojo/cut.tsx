import { cn } from "@/lib/utils";

/**
 * Text cut by one diagonal stroke. It slashes open once as it scrolls into view, or on
 * load with `intro`. The lower half is a visual copy, hidden from assistive tech.
 */
export default function Cut({ children, intro }: { children: React.ReactNode; intro?: boolean }) {
  return (
    <span className={cn("cut", intro && "cut-intro")}>
      <span className="cut-a">{children}</span>
      <span className="cut-b" aria-hidden>
        {children}
      </span>
      <span className="cut-line" aria-hidden />
    </span>
  );
}
