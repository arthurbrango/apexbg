import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QualificationBand } from "@/components/QualificationBand";
import { faqItems } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(
  "Frequently Asked Questions",
  "Straight answers about the offer, investment, ownership, business models, launch timeline, owner responsibilities, proof, and results.",
  "/faq",
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
};

export default function FAQPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero index="06" eyebrow="STRAIGHT ANSWERS" title="Serious Questions Deserve Clear Answers." description="Ownership is a consequential decision. Here is what qualified applicants usually want to understand before taking the next step." path="/faq" />
      <section className="content-section section-charcoal"><div className="shell faq-list">{faqItems.map((item, index) => <details key={item.question}><summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{item.question}</span><i className="faq-plus" aria-hidden="true" /></summary><div className="faq-answer"><p>{item.answer}</p></div></details>)}</div></section>
      <QualificationBand />
    </main>
  );
}
