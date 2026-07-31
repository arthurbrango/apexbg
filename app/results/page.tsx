import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { SectionHeading } from "@/components/SectionHeading";
import { caseStudies } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "Results",
  "Learn how qualified applicants can review anonymized, verified evidence without exposing confidential customer or financial information.",
  "/results",
);

const proofSteps = [
  ["01", "Qualify", "Complete the application so the team can determine whether a private review is appropriate."],
  ["02", "Review context", "Understand the relevant model, operating period, and what the supporting material can responsibly demonstrate."],
  ["03", "Inspect evidence", "Review anonymized source material during a private conversation without publishing sensitive records."],
  ["04", "Evaluate fit", "Use the evidence as one input-alongside effort, risk, market, and personal fit-not as a guarantee."],
] as const;

export default function ResultsPage() {
  return (
    <main id="main-content">
      <PageHero index="04" eyebrow="PROOF WITHOUT THE PERFORMANCE" title="Real Businesses. Real Results." description="Credibility matters. So does protecting the customer and financial information inside supporting records. Qualified applicants can review anonymized evidence privately." path="/results" />
      <section className="content-section section-charcoal">
        <div className="shell intro-two-col">
          <div><p className="eyebrow">THE PRIVATE-PROOF POLICY</p><h2>Evidence Should Be Useful, Not Exploitative.</h2></div>
          <div className="intro-aside"><strong>Private review. Source context. Anonymized records.</strong><p>Supporting material is reviewed with the context needed to understand it. Customer names, account details, and sensitive identifiers are protected. No screenshot, quote, revenue number, or percentage is published here without verification and approval.</p></div>
        </div>
      </section>
      <section className="content-section section-dark">
        <div className="shell"><SectionHeading eyebrow="HOW REVIEW WORKS" title="A Responsible Four-Step Proof Process." />
          <div className="proof-process">{proofSteps.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="content-section section-charcoal">
        <div className="shell"><SectionHeading eyebrow="CASE STUDY LIBRARY" title="Reserved for Verified, Approved Data." description="These modules are intentionally honest placeholders. They become public only when the supporting evidence and publication rights are confirmed." />
          <div className="case-placeholders">{caseStudies.map((item, index) => <article key={item.id}><span>CASE / 0{index + 1}</span><div className="case-watermark">VERIFIED</div><h3>{item.label}</h3><p>{item.status}</p></article>)}</div>
        </div>
      </section>
      <section className="content-section section-dark"><div className="shell legal-note"><strong>Results context:</strong> Individual outcomes depend on the owner, market, investment, execution, timing, business model, and other factors. Supporting evidence is not a promise of future performance.</div></section>
      <QualificationBand />
    </main>
  );
}
