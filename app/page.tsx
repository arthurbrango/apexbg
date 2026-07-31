import { AnimatedLine } from "@/components/AnimatedLine";
import { BuildDiagram } from "@/components/BuildDiagram";
import { ModelSelector } from "@/components/ModelSelector";
import { QualificationBand } from "@/components/QualificationBand";
import { SectionHeading } from "@/components/SectionHeading";
import { TrackedLink } from "@/components/TrackedLink";
import {
  caseStudies,
  comparisonRows,
  includedServices,
  investmentPaths,
  operatingSystem,
  responsibilityRows,
  statistics,
} from "@/data/site";

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <AnimatedLine className="hero-loop" variant="loop" color="navy" delay={0.2} />
        <div className="hero-content shell">
          <div className="hero-copy">
            <p className="eyebrow">FROM EMPLOYEE TO OWNER</p>
            <h1>Build Something<br /><span className="hero-emphasis"><em>You</em> Own.<AnimatedLine className="hero-headline-line" variant="underline" color="orange" delay={0.55} /></span></h1>
            <p className="hero-description">
              Choose an online B2B business matched to your goals, experience, and investment level. We help provide the brand, systems, technology, training, and launch support required to bring it to market.
            </p>
            <div className="hero-actions">
              <TrackedLink className="button" href="/apply" eventName="primary_cta_click" eventData={{ location: "hero" }}>
                See If You Qualify <span aria-hidden="true">&#8599;</span>
              </TrackedLink>
              <TrackedLink className="text-link" href="/business-models" eventName="business_model_interest" eventData={{ location: "hero" }}>
                Explore the Business Models <span aria-hidden="true">&rarr;</span>
              </TrackedLink>
            </div>
          </div>
          <div className="hero-visual">
            <BuildDiagram />
            <p><span>25</span> years of operating experience, translated into a clearer path to ownership.</p>
          </div>
        </div>
        <div className="hero-credibility"><div className="shell"><span>25 years building businesses</span><i /><span>100+ companies helped</span><i /><span>Multiple investment paths</span></div></div>
      </section>

      <section className="transition-statement section-dark">
        <div className="shell transition-grid">
          <div className="transition-index"><span>01</span><i /></div>
          <blockquote>&ldquo;You already know how to work. The next question is whether all that work is building something <em>you own.</em>&rdquo;</blockquote>
          <p>Ownership is not an escape from effort. It is the decision to direct your effort toward an asset, a client base, and an operating company with your name behind it.</p>
        </div>
      </section>

      <section className="operating section-ivory">
        <div className="shell">
          <SectionHeading eyebrow="A CONNECTED LAUNCH SYSTEM" title="Not Just Information. An Operating Foundation." description="We don't teach you how to dream about owning a business. We help you select, build, launch, and operate one." />
          <div className="operating-track">
            <AnimatedLine className="operating-line" variant="sweep" color="navy" />
            {operatingSystem.map((step) => (
              <article key={step.number}><div className="operating-node"><span>{step.number}</span></div><h3>{step.title}</h3><p>{step.description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="selection section-charcoal">
        <div className="shell selection-grid">
          <div className="selection-intro">
            <p className="eyebrow">THE RIGHT MODEL MATTERS</p>
            <h2>Your Best Opportunity Is Personal.</h2>
            <p>Background screening is one confirmed path. Additional online B2B opportunities are introduced privately when qualification shows a responsible fit.</p>
            <div className="confirmed-model"><span className="status-dot" /><div><small>CONFIRMED OPPORTUNITY</small><strong>Background Screening Company</strong></div></div>
          </div>
          <ModelSelector compact />
        </div>
      </section>

      <section className="investments section-dark">
        <div className="shell">
          <div className="split-heading">
            <SectionHeading eyebrow="THREE INVESTMENT PATHS" title="Choose the Depth of Your Buildout." />
            <p>These are qualification ranges, not fixed packages. Final investment depends on the selected company, required setup, and level of support.</p>
          </div>
          <div className="investment-list">
            <AnimatedLine className="investment-line" variant="arc" color="orange" />
            {investmentPaths.map((path, index) => (
              <article key={path.name} className={index === 1 ? "is-featured" : ""}>
                <span className="investment-index">{path.index}</span>
                <div><p className="eyebrow">{path.name.toUpperCase()}</p><h3>{path.range}</h3></div>
                <p>{path.description}</p>
                <TrackedLink className="round-link" href={`/apply?tier=${encodeURIComponent(path.name)}`} aria-label={`Apply for the ${path.name} investment path`} eventName="investment_tier_selection" eventData={{ tier: path.name, location: "homepage" }}>&#8599;</TrackedLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="included-preview section-ivory">
        <div className="shell included-layout">
          <div className="included-visual">
            <BuildDiagram compact />
            <span>INFRASTRUCTURE OVER HYPE</span>
          </div>
          <div className="included-copy">
            <SectionHeading eyebrow="WHAT GETS BUILT" title="A Business Needs More Than an Idea." description="The exact buildout varies by model. The intent does not: create a connected company foundation you can learn, launch, and operate." />
            <div className="service-index-list">
              {includedServices.map((service) => <div key={service.number}><span>{service.number}</span><strong>{service.title}</strong><p>{service.description}</p></div>)}
            </div>
            <TrackedLink className="text-link text-link--dark" href="/whats-included" eventName="primary_cta_click" eventData={{ location: "included_preview" }}>See the complete buildout <span aria-hidden="true">&rarr;</span></TrackedLink>
          </div>
        </div>
      </section>

      <section className="responsibilities section-charcoal">
        <div className="shell">
          <SectionHeading eyebrow="A REAL PARTNERSHIP" title="We Build the Framework. You Build the Business." description="Background Startup provides infrastructure and guidance. Ownership still demands learning, outreach, relationships, management, and decisions." />
          <div className="responsibility-table" role="table" aria-label="Responsibility comparison">
            <div className="responsibility-head" role="row"><div role="columnheader">Background Startup</div><div role="columnheader">Business Owner</div></div>
            {responsibilityRows.map(([company, owner], index) => <div className="responsibility-row" role="row" key={company}><div role="cell"><span>0{index + 1}</span>{company}</div><div role="cell">{owner}</div></div>)}
          </div>
        </div>
      </section>

      <section className="results-preview section-dark">
        <div className="shell results-layout">
          <div className="results-copy">
            <p className="eyebrow">PROOF, HANDLED RESPONSIBLY</p>
            <h2>Real Businesses.<br />Real Results.</h2>
            <p>Companies launched through our network have produced meaningful results across multiple business models. Because supporting records can contain confidential customer and financial information, qualified applicants may review anonymized evidence during a private strategy call.</p>
            <TrackedLink className="button button--outline" href="/results" eventName="primary_cta_click" eventData={{ location: "results_preview" }}>How Private Proof Works <span aria-hidden="true">&rarr;</span></TrackedLink>
            <small>Individual results depend on the owner, market, investment, execution, and other factors.</small>
          </div>
          <div className="case-placeholders">
            {caseStudies.map((item, index) => <article key={item.id}><span>CASE / 0{index + 1}</span><div className="case-watermark">VERIFIED</div><h3>{item.label}</h3><p>{item.status}</p></article>)}
          </div>
        </div>
      </section>

      <section className="comparison section-ivory">
        <div className="shell">
          <div className="split-heading"><SectionHeading eyebrow="WHY NOT START ALONE?" title="Reduce Guesswork. Keep Ownership." /><p>Support does not remove risk. It replaces a fragmented start with a more deliberate sequence, connected infrastructure, and experienced guidance.</p></div>
          <div className="comparison-table" role="table" aria-label="Starting alone compared with Background Startup">
            <div className="comparison-head" role="row"><div role="columnheader">Decision area</div><div role="columnheader">Starting alone</div><div role="columnheader">With Background Startup</div></div>
            {comparisonRows.map(([area, alone, supported]) => <div className="comparison-row" role="row" key={area}><div role="cell"><strong>{area}</strong></div><div role="cell">{alone}</div><div role="cell">{supported}</div></div>)}
          </div>
        </div>
      </section>

      <section className="experience section-charcoal">
        <div className="shell">
          <AnimatedLine className="experience-line" variant="loop" color="orange" />
          <p className="eyebrow">EXPERIENCE THAT BUILDS</p>
          <div className="experience-grid">
            {statistics.map((stat, index) => <article key={stat.value} className={index === 0 ? "experience-lead" : ""}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}
          </div>
          <p className="experience-note">Company and team experience-not a promise of what any individual applicant will achieve.</p>
        </div>
      </section>

      <QualificationBand />
    </main>
  );
}
