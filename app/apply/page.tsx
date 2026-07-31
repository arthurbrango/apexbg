import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "Qualification Application",
  "Apply to explore your fit for an online B2B business buildout with Background Startup.",
  "/apply",
);

type ApplyPageProps = { searchParams: Promise<{ profile?: string; tier?: string }> };

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const params = await searchParams;
  return (
    <main id="main-content" className="application-shell">
      <div className="shell application-intro">
        <aside className="application-aside">
          <p className="eyebrow">QUALIFICATION APPLICATION</p>
          <h1>Is Ownership<br />Your Next Move?</h1>
          <p>This application helps us understand your experience, goals, resources, and readiness before a business model is discussed.</p>
          <div className="application-assurance"><strong>Four focused steps.</strong><br />Your information should be delivered only to the verified lead endpoint configured for this site.</div>
        </aside>
        <section className="application-panel" aria-label="Qualification application form"><ApplicationForm initialProfile={params.profile} initialTier={params.tier} /></section>
      </div>
    </main>
  );
}
