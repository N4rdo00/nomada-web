"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const NAV_LINKS = [
  { href: "/capabilities", idx: "01", key: "capabilities" },
  { href: "/method", idx: "02", key: "method" },
  { href: "/manifesto", idx: "03", key: "manifesto" },
  { href: "/work", idx: "04", key: "work" },
  { href: "/contact", idx: "05", key: "signals" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <header className="nav">
      <div className="wrap nav-row">
        {/* Logo */}
        <Link className="nav-logo" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/logo-vertical-white.svg" alt="NomadaOps" />
        </Link>

        {/* Nav links */}
        <nav className="nav-links" aria-label="primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={pathname === link.href ? "is-active" : ""}
            >
              <span className="idx">{link.idx}</span>
              {t(link.key)}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link className="nav-cta" href="/contact">
          <span className="dot" />
          {t("cta")}
        </Link>
      </div>
    </header>
  );
}
