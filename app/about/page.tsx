import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { SectionHeading } from "@/components/SectionHeading";
import { statistics, teamPlaceholders } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "About",
  "Meet the operator-led philosophy behind Background Startup: infrastructure over hype, effort over promises, and long-term company building.",
  "/about",
);

const principles = [
  ["01", "Infrastructure over hype", "A company needs systems, positioning, technology, and processes before it needs motivational language."],
  ["02", "Ownership requires effort", "The owner learns, sells, builds relationships, manages, and makes decisions. Support makes that work more deliberate."],
  ["03", "Fit before recommendation", "The best model is the one aligned to the applicant's skills, resources, desired involvement, and market reality."],
  ["04", "Operating relationships", "Launch is a milestone, not the finish line. The philosophy is built around companies that continue to operate and improve."],
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero index="05" eyebrow="OPERATORS, NOT GURUS" title="Built From Business Experience, Not Internet Theater." description="Background Startup is grounded in the work of building and operating companies: selecting markets, establishing infrastructure, supporting launches, and solving the practical problems that come after." path="/about" />
      <section className="content-section section-charcoal">
        <div className="shell intro-two-col"><div><p className="eyebrow">THE EXPERIENCE</p><h2>Twenty-Five Years of Building the Work Behind the Brand.</h2></div><div className="intro-aside"><strong>More than 100 companies helped through the team&apos;s experience.</strong><p>That experience spans business buildout, market entry, operating systems, and long-term guidance across multiple business models. These are company and team achievements-not guarantees for applicants.</p></div></div>
        <div className="shell experience-grid">{statistics.map((stat, index) => <article key={stat.value} className={index === 0 ? "experience-lead" : ""}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>
      </section>
      <section className="content-section section-dark"><div className="shell"><SectionHeading eyebrow="THE OPERATING PHILOSOPHY" title="Four Principles Behind Every Buildout." /><div className="operator-principles">{principles.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="content-section section-charcoal"><div className="shell"><SectionHeading eyebrow="LEADERSHIP" title="Verified Profiles Will Live Here." description="The layout is ready. Names, biographies, photographs, and a verifiable company timeline will be added only after approved information is supplied." /><div className="team-placeholders">{teamPlaceholders.map((member, index) => <article className="team-placeholder" key={member.role}><div className="portrait-placeholder" aria-hidden="true">0{index + 1}</div><small>PROFILE RESERVED</small><h3>{member.role}</h3><p>Awaiting verified name, biography, and approved photography.</p></article>)}</div></div></section>
      <QualificationBand />
    </main>
  );
}
