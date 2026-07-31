"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { BrandMark } from "@/components/BrandMark";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} className={pathname === item.href ? "is-active" : ""} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          className="button button--compact header-cta"
          href="/apply"
          onClick={() => trackEvent("primary_cta_click", { location: "header" })}
        >
          See If You Qualify
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link
            className="button"
            href="/apply"
            tabIndex={open ? 0 : -1}
            onClick={() => trackEvent("primary_cta_click", { location: "mobile_menu" })}
            onNavigate={() => setOpen(false)}
          >
            See If You Qualify
          </Link>
        </nav>
      </div>
    </header>
  );
}
