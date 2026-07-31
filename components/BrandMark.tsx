import Link from "next/link";

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand-mark${light ? " brand-mark--light" : ""}`} href="/" aria-label="Background Startup home">
      <span className="brand-symbol" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="brand-words">
        <strong>Background</strong>
        <span>Startup</span>
      </span>
    </Link>
  );
}
