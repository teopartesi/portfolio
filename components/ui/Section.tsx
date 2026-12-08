type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 sm:px-8">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 font-sans text-base/6 font-medium uppercase text-ink-accent">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="type-heading-card text-heading">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 type-body-reading text-muted">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
