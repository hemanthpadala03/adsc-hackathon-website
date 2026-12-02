import { cn } from "cn";

/** The sustAInIT name as in the logo: the letters AI are highlighted. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-wordmark font-bold tracking-tight", className)}>
      sust<span className="text-ai">AI</span>nIT
    </span>
  );
}
