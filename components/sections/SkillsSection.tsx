import { Badge } from "@teopartesi/source-design-system";
import { Bot, Cloud, Code2, ListChecks, Workflow, type LucideIcon } from "lucide-react";

import { skills } from "@/lib/data";
import { Section } from "@/components/ui/Section";

const categoryIcons: Record<string, LucideIcon> = {
  DevOps: Workflow,
  "Cloud & Infra": Cloud,
  "Développement Web": Code2,
  "Tests et qualité": ListChecks,
  "Assistants IA": Bot,
};

export function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Compétences"
      title="Les outils que j’utilise en mission et sur mes projets."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => {
          const CategoryIcon = categoryIcons[group.category] ?? Code2;

          return (
            <article
              key={group.category}
              className="rounded-lg border border-border bg-surface/60 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-muted text-ink-accent">
                  <CategoryIcon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="type-heading-card text-heading">
                  {group.category}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
