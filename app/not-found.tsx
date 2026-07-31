import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="page-hero"><div className="shell page-hero-copy"><p className="eyebrow">404 / NOT FOUND</p><h1>This Path Doesn&apos;t Lead to Ownership.</h1><p className="page-hero-description">The page may have moved, but the next step is still clear.</p><Link className="button" href="/">Return Home <span aria-hidden="true">&rarr;</span></Link></div></main>;
}
