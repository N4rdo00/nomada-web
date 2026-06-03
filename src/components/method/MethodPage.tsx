"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const phases = [1, 2, 3, 4] as const;

export function MethodPage() {
  const t = useTranslations("process");
  const m = useTranslations("method_page");

  return (
    <div className="method-page">
      {/* ---- back link ---- */}
      <div className="wrap">
        <div className="method-back" data-reveal>
          <Link href="/" className="cap-page-back">
            <span className="cap-page-back-arrow">&larr;</span>
            {m("back")}
          </Link>
        </div>
      </div>

      {/* ---- hero header ---- */}
      <section className="method-hero">
        <div className="wrap">
          <div className="method-hero-inner" data-reveal>
            <div className="section-num">
              <span>{t("num")}</span>
              <span className="nrm">&middot;</span>
              <span className="nrm">{t("label")}</span>
            </div>

            <h1 className="method-title">
              {t("title_pre")}
              <em>{t("title_em")}</em>
              {t("title_post")}
            </h1>

            <p className="method-lead">{m("hero_lead")}</p>
          </div>
        </div>
      </section>

      {/* ---- philosophy section ---- */}
      <section className="method-section method-philosophy">
        <div className="wrap">
          <div className="method-philosophy-grid">
            <div className="method-philosophy-label" data-reveal>
              <span className="manifesto-glyph">&loz;</span>
              {m("philosophy_label")}
            </div>
            <div className="method-philosophy-content" data-reveal data-d="1">
              <p className="method-philosophy-text">{m("philosophy_text")}</p>
              <p className="method-philosophy-text">{m("philosophy_text2")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- phase detail cards ---- */}
      <section className="method-section method-phases-section">
        <div className="wrap">
          <div className="method-phases-head" data-reveal>
            <div className="section-num">
              <span className="nrm">{m("phases_label")}</span>
            </div>
            <h2 className="method-phases-title">
              {m("phases_title_pre")}
              <em>{m("phases_title_em")}</em>
              {m("phases_title_post")}
            </h2>
          </div>

          <div className="method-phases-grid">
            {phases.map((n) => {
              const deliverables: string[] = m.raw(`phase${n}_deliverables`);
              return (
                <article
                  key={n}
                  className="method-phase-item"
                  data-reveal
                  data-d={String(n)}
                >
                  <div className="method-phase-num">{t(`phase${n}_num`)}</div>
                  <h3 className="method-phase-name">{t(`phase${n}_title`)}</h3>
                  <p className="method-phase-text">{t(`phase${n}_desc`)}</p>

                  <div className="method-phase-deliverables">
                    <span className="method-phase-del-label">{m("deliverables_label")}</span>
                    <ul>
                      {deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="method-phase-spec">
                    <span>{t(`phase${n}_spec_label`)}</span>
                    <span>{t(`phase${n}_spec_value`)}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- guarantees section ---- */}
      <section className="method-section method-guarantees">
        <div className="wrap">
          <div className="method-guarantees-head" data-reveal>
            <h2 className="method-guarantees-title">{m("guarantees_title")}</h2>
            <p className="method-guarantees-lead">{m("guarantees_lead")}</p>
          </div>

          <div className="method-guarantees-grid">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="method-guarantee-card"
                data-reveal
                data-d={String(n)}
              >
                <span className="method-guarantee-idx">
                  {String(n).padStart(2, "0")}
                </span>
                <h4 className="method-guarantee-name">{m(`guarantee${n}_title`)}</h4>
                <p className="method-guarantee-desc">{m(`guarantee${n}_desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="method-page-cta">
        <div className="wrap">
          <div className="method-page-cta-inner" data-reveal>
            <h2 className="method-page-cta-title">{m("cta_title")}</h2>
            <p className="method-page-cta-desc">{m("cta_desc")}</p>
            <a className="btn" href="mailto:admin@nomadaops.com">
              {m("cta_button")} <span className="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
