import type { Metadata } from "next";
import { ModelSelector } from "@/components/ModelSelector";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { SectionHeading } from "@/components/SectionHeading";
import { businessModels, selectionFactors } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "Business Models",
  "Explore how Background Startup matches qualified professionals to online B2B business opportunities.",
  "/business-models",
);

export default function BusinessModelsPage() {
  return (
    <main id="main-content">
      <PageHero index="01" eyebrow="THE PRIVATE PORTFOLIO" title="The Right Business Starts With the Right Fit." description="A strong opportunity is not simply attractive on paper. It must fit the owner's experience, resources, involvement, and ability to bring it to market." path="/business-models" />

      <section className="content-section section-charcoal">
        <div className="shell intro-two-col">
          <div><p className="eyebrow">FIT BEFORE BUILDOUT</p><h2>We Select for the Operator, Not the Trend.</h2></div>
          <div className="intro-aside"><strong>One portfolio. Different operator profiles.</strong><p>Background Startup evaluates the person and the opportunity together. The goal is a business you can understand, sell, manage, and grow-not a public menu designed to make every option look right for everyone.</p></div>
        </div>
        <div className="shell factor-list">
          {selectionFactors.map((factor, index) => <div key={factor}><span>0{index + 1}</span><strong>{factor}</strong></div>)}
        </div>
      </section>

      <section className="content-section section-dark">
        <div className="shell">
          <SectionHeading eyebrow="CURRENT PORTFOLIO VIEW" title="Confirmed Publicly. Discussed Privately." description="We publish only validated opportunity names. Additional models are reviewed during qualification so selection stays grounded in fit." />
          <div className="model-showcase">
            {businessModels.map((model) => (
              <article className="model-card" key={model.slug}>
                <span className="model-status">{model.status === "confirmed" ? "CONFIRMED OPPORTUNITY" : "QUALIFICATION REQUIRED"}</span>
                <h3>{model.name}</h3><p>{model.summary}</p>
                <div className="model-fit">{model.fitFactors.map((factor) => <span key={factor}>{factor}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-charcoal">
        <div className="shell"><SectionHeading eyebrow="EXPLORE YOUR FIT" title="Shape the First Conversation." description="Choose the factors that best describe you. This is an exploration, not an automated recommendation." /><ModelSelector /></div>
      </section>
      <QualificationBand />
    </main>
  );
}
