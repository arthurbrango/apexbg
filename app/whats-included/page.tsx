import type { Metadata } from "next";
import { BuildDiagram } from "@/components/BuildDiagram";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { SectionHeading } from "@/components/SectionHeading";
import { includedServices, responsibilityRows } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "What's Included",
  "See the strategy, brand, technology, operations, training, sales enablement, launch, and ongoing support behind a Background Startup buildout.",
  "/whats-included",
);

export default function WhatsIncludedPage() {
  return (
    <main id="main-content">
      <PageHero index="03" eyebrow="THE COMPANY BUILDOUT" title="The Infrastructure Behind Ownership." description="A serious business is a connected system: strategy, brand, technology, processes, training, market entry, and the owner who puts it all to work." path="/whats-included" />
      <section className="content-section section-ivory">
        <div className="shell included-layout">
          <div className="included-visual"><BuildDiagram compact /><span>BUILT AS A CONNECTED SYSTEM</span></div>
          <div><SectionHeading eyebrow="FROM PLAN TO PLATFORM" title="Eight Parts of a Complete Launch Foundation." description="Exact deliverables vary by business model. These are the core workstreams that create a usable operating foundation." />
            <div className="service-index-list">{includedServices.map((service) => <div key={service.number}><span>{service.number}</span><strong>{service.title}</strong><p>{service.description}</p></div>)}</div>
          </div>
        </div>
      </section>
      <section className="content-section section-charcoal">
        <div className="shell"><SectionHeading eyebrow="THE BUILDOUT MAP" title="Specialized Work, Connected Around One Company." />
          <div className="service-mosaic">{includedServices.map((service) => <article className="service-block" key={service.number}><span>{service.number}</span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>
        </div>
      </section>
      <section className="content-section section-dark">
        <div className="shell"><SectionHeading eyebrow="CLEAR RESPONSIBILITIES" title="Guidance Does Not Replace Ownership." description="The framework is provided with you. The work of operating the company remains yours." />
          <div className="responsibility-table" role="table" aria-label="Responsibility comparison">
            <div className="responsibility-head" role="row"><div role="columnheader">Background Startup</div><div role="columnheader">Business Owner</div></div>
            {responsibilityRows.map(([company, owner], index) => <div className="responsibility-row" role="row" key={company}><div role="cell"><span>0{index + 1}</span>{company}</div><div role="cell">{owner}</div></div>)}
          </div>
        </div>
      </section>
      <QualificationBand />
    </main>
  );
}
