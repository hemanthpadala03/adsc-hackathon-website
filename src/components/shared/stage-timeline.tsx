import { Flag, Presentation, Rocket, Terminal } from "lucide-react";

import { ScrollFill } from "@/components/shared/scroll-fill";

const icons = [Rocket, Terminal, Presentation, Flag];

/** The stages of the event on a line that fills with light as the page is scrolled. */
export function StageTimeline({
  stages,
}: {
  stages: { title: string; note: string }[];
}) {
  return (
    <ScrollFill className="timeline">
      <ol aria-label="Programme overview" className="contents">
        {stages.map((stage, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={stage.title} data-step className="timeline-step">
              <span className="timeline-node" aria-hidden="true">
                <Icon className="size-5" />
              </span>
              <div className="pt-1">
                <p className="font-serif text-2xl font-bold text-foreground">
                  {stage.title}
                </p>
                <p className="mt-1 text-muted-foreground">{stage.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </ScrollFill>
  );
}
