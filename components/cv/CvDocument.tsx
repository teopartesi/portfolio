import { contact, cv, experience, profile, siteMetadata, skills } from "../../lib/data";

type CvVariant = keyof typeof cv.variants;

type CvDocumentProps = {
  variant: CvVariant;
  portrait?: string;
};

function plainText(value: string) {
  return value.replace(/^[^\p{L}\p{N}]+/u, "").replace(/\s*[⚙💻]\uFE0F?/gu, "").trim();
}

export function CvDocument({ variant, portrait = "/images/profile.png" }: CvDocumentProps) {
  const links = contact.links.filter(({ platform }) => platform === "linkedin" || platform === "github");
  const jobs = experience.filter(item => item.includeInCv !== false);

  return (
    <article className={`cv-sheet cv-${variant}`} aria-label={`CV de ${profile.name}`}>
      <header className="cv-heading">
        <div>
          <h1>{profile.name}</h1>
          <p className="cv-role">{plainText(profile.role)}</p>
          <div className="cv-contact">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={siteMetadata.url}>{new URL(siteMetadata.url).hostname}</a>
            {links.map(link => <a key={link.platform} href={link.href}>{link.label}</a>)}
          </div>
        </div>
        {variant === "pro" && (
          // Standalone PDF input needs an image that does not require the Next.js server.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={portrait} width="76" height="76" alt="" className="cv-portrait" />
        )}
      </header>
      <p className="cv-intro">{profile.tagline}</p>
      <section>
        <h2>Expériences professionnelles</h2>
        {jobs.map(item => (
          <section className="cv-job" key={`${item.organization}-${item.role}`}>
            <div className="cv-job-heading">
              <h3>{item.organization}</h3>
              <span>{item.period}</span>
            </div>
            <p className="cv-job-role">{item.role}</p>
            <p>{item.summary}</p>
            <ul>
              {item.highlights.slice(0, 2).map(point => <li key={point}>{plainText(point)}</li>)}
              {item.aiUsage && <li>{item.aiUsage}</li>}
            </ul>
          </section>
        ))}
      </section>
      <section>
        <h2>Projet personnel · {plainText(cv.personalProject.title)}</h2>
        <p>{cv.personalProject.description}</p>
      </section>
      <section>
        <h2>Compétences techniques</h2>
        <dl>
          {skills.map(group => (
            <div key={group.category}>
              <dt>{group.category}</dt>
              <dd>{group.items.map(plainText).join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Formation et langues</h2>
        <div className="cv-job-heading">
          <h3>{cv.education.degree}</h3>
          <span>{cv.education.period}</span>
        </div>
        <p>{cv.education.detail}</p>
        <p>{cv.education.project}</p>
        <p>{cv.languages}</p>
      </section>
    </article>
  );
}
