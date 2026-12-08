import { Badge } from "@teopartesi/source-design-system";
import { CalendarDays } from "lucide-react";

import { experience } from "@/lib/data";
import { Section } from "@/components/ui/Section";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="Parcours"
      title="Expériences professionnelles et académiques."
    >
      <ol className="relative ml-2 max-w-5xl border-l border-border">
        {experience.map((item) => (
          <li
            key={`${item.organization}-${item.role}`}
            className="relative pb-6 pl-7 last:pb-0 sm:pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-8 size-2.5 rounded-full bg-accent ring-4 ring-background"
            />

            <article className="rounded-lg border border-border bg-surface-muted p-5 transition-colors hover:border-accent/30 hover:bg-surface-hover sm:p-7">
              <div className="flex min-w-0 flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <p className="wrap-break-words font-sans text-base/6 font-medium text-ink-accent">
                    {item.organization}
                  </p>
                  <h3 className="mt-2 wrap-break-words type-heading-card text-heading">
                    {item.role}
                  </h3>
                  <span className="mt-3 inline-block max-w-full wrap-break-words rounded-full border border-border bg-surface-muted px-2.5 py-1 type-label-badge text-foreground">
                    {item.type}
                  </span>
                </div>

                <p className="flex max-w-full items-center gap-2 wrap-break-words rounded-full border border-accent/20 bg-accent-muted px-3 py-1.5 type-label-badge text-ink-accent md:w-fit md:shrink-0">
                  <CalendarDays
                    className="size-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="sr-only">Période : </span>
                  {item.period}
                </p>
              </div>

              <p className="mt-5 max-w-3xl wrap-break-words type-body-reading text-foreground">
                {item.summary}
              </p>

              <ul className="mt-5 grid max-w-3xl gap-3 wrap-break-words type-body-reading text-foreground">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex min-w-0 gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-3 size-1.5 shrink-0 rounded-full bg-accent/80"
                    />
                    <span className="min-w-0 wrap-break-words">{highlight}</span>
                  </li>
                ))}
              </ul>

              {item.aiUsage && (
                <p className="mt-4 max-w-3xl type-body-reading text-foreground">
                  <strong className="block font-semibold">🤖 Usage de l’IA</strong>
                  {item.aiUsage}
                </p>
              )}

              {item.technologies.length > 0 ? (
                <ul
                  aria-label={`Technologies et outils pour ${item.organization}`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {item.technologies.map((technology) => (
                    <li key={technology}>
                      <Badge>{technology}</Badge>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
