import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { processSteps } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "How It Works",
  "A transparent six-step journey from qualification and business selection through company buildout, launch, and growth support.",
  "/how-it-works",
);

export default function HowItWorksPage() {
  return (
    <main id="main-content">
      <PageHero index="02" eyebrow="FROM FIT TO MARKET" title="A Deliberate Path From Professional to Owner." description="Every company is different. The process remains structured: qualify carefully, select responsibly, build the infrastructure, learn the model, and enter the market prepared to operate." path="/how-it-works" />
      <section className="content-section section-charcoal">
        <div className="shell process-timeline">
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
              <div className="process-step-number">{step.number}</div>
              <div className="process-step-copy"><small>STAGE {step.number}</small><h2>{step.title}</h2><p>{step.description}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section section-dark">
        <div className="shell intro-two-col">
          <div><p className="eyebrow">REALISTIC TIMING</p><h2>The Calendar Follows the Company.</h2></div>
          <div className="intro-aside"><strong>No artificial countdowns.</strong><p>Launch timing depends on the selected model, required vendors, infrastructure, applicant availability, training progress, and decision speed. A responsible timeline is established during planning rather than promised before discovery.</p></div>
        </div>
      </section>
      <QualificationBand />
    </main>
  );
}
