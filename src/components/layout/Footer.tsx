"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="lm" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/logo-vertical-color.svg" alt="NomadaOps" />
            </Link>
            <p>{t("description")}</p>
          </div>

          <div className="foot-col">
            <h4>{t("index_title")}</h4>
            <Link href="/capabilities">{nav("capabilities")}</Link>
            <Link href="/method">{nav("method")}</Link>
            <Link href="/work">{nav("work")}</Link>
            <Link href="/#stats">{nav("signals")}</Link>
            <Link href="/contact">{nav("cta")}</Link>
          </div>

          <div className="foot-col">
            <h4>{t("contact_title")}</h4>
            <a href={`mailto:${t("email")}`}>{t("email")}</a>
            <a href={`tel:+50686494550`}>{t("phone")}</a>
            <span>{t("location")}</span>
          </div>
        </div>

        <div className="foot-bottom">
          <span>{t("rights", { year })}</span>
          <span className="live">{t("built_in")}</span>
        </div>
      </div>
    </footer>
  );
}
