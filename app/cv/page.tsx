import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@teopartesi/source-design-system";

import { CvDocument } from "@/components/cv/CvDocument";
import { cv, profile } from "@/lib/data";
import "./cv.css";

export const metadata: Metadata = {
  title: `CV · ${profile.name}`,
  description: "Parcours, compétences et formation de Téo Partesi. CV disponible en PDF.",
  alternates: { canonical: "/cv" },
  openGraph: { title: `CV · ${profile.name}`, url: "/cv" },
};

export default async function CvPage({ searchParams }: {
  searchParams: Promise<{ version?: string | string[] }>;
}) {
  const variant = (await searchParams).version === "pro" ? "pro" : "clair";
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link href="/" className="cv-back">← Portfolio</Link>
        <nav aria-label="Version du CV">
          {Object.entries(cv.variants).map(([id, label]) => (
            <Link key={id} href={id === "clair" ? "/cv" : "/cv?version=pro"} aria-current={id === variant ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <ButtonLink href={`/cv-downloads/Teo-Partesi-${variant}.pdf`} download>
          Télécharger le PDF
        </ButtonLink>
      </div>
      <CvDocument variant={variant} />
    </main>
  );
}
