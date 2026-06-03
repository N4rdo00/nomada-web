"use client";

import { useTranslations } from "next-intl";

export function CTA() {
  const t = useTranslations("cta");

  return (
    <section id="contact" className="cta-banner">
      <div className="orbit">
        <div className="orbit-ring" />
        <div className="orbit-ring" />
        <div className="orbit-ring" />
      </div>

      <div className="wrap">
        <div className="cta-inner" data-reveal>
          <div className="tag">{t("tag")}</div>

          <h2>
            {t("title_pre")}
            <em>{t("title_em")}</em>
            {t("title_post")}
          </h2>

          <p>{t("lead")}</p>

          <div className="row">
            <a className="btn" href={`mailto:${t("email")}`}>
              {t("email")} <span className="arrow" />
            </a>
            <a className="btn btn-ghost" href="#">
              {t("book")} <span className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
