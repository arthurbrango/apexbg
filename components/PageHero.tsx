import Link from "next/link";
import { AnimatedLine } from "@/components/AnimatedLine";
import { breadcrumbSchema } from "@/lib/seo";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  index: string;
};

export function PageHero({ eyebrow, title, description, path, index }: PageHeroProps) {
  const schema = breadcrumbSchema(title, path);

  return (
    <section className="page-hero" data-index={index}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="page-hero-grid shell">
        <div className="page-hero-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-hero-description">{description}</p>
        </div>
        <div className="page-hero-index" aria-hidden="true">
          <span>{index}</span>
          <i>BACKGROUND / STARTUP</i>
        </div>
        <AnimatedLine className="page-hero-line" variant={Number(index) % 2 === 0 ? "arc" : "loop"} color={Number(index) % 3 === 0 ? "orange" : "navy"} delay={0.25} />
      </div>
    </section>
  );
}
