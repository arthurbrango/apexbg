import { TrackedLink } from "@/components/TrackedLink";
import { AnimatedLine } from "@/components/AnimatedLine";

export function QualificationBand() {
  return (
    <section className="qualification-band">
      <div className="qualification-orbit" aria-hidden="true"><span>OWNER</span></div>
      <AnimatedLine className="qualification-line" variant="sweep" color="orange" />
      <div className="shell qualification-content">
        <p className="eyebrow">THE NEXT MOVE</p>
        <h2>Not Everyone Is Ready to Own a Business.</h2>
        <p>We work best with people who have the ambition, resources, and discipline to build something real.</p>
        <TrackedLink className="button button--light" href="/apply" eventName="primary_cta_click" eventData={{ location: "qualification_band" }}>
          See If You Qualify <span aria-hidden="true">&#8599;</span>
        </TrackedLink>
      </div>
    </section>
  );
}
