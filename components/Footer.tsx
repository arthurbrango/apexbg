import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { navigation, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <BrandMark light />
          <p>
            A guided path for qualified professionals ready to select, build, launch, and operate a real online B2B business.
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        </div>
        <div>
          <p className="footer-label">Start</p>
          <nav className="footer-links" aria-label="Application links">
            <Link href="/apply">Qualification application</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <p className="footer-placeholder">Verified contact details will be added before public launch.</p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
        <p>
          Individual results vary and depend on the owner, market, investment, execution, timing, and other factors. No result is guaranteed.
        </p>
      </div>
    </footer>
  );
}
