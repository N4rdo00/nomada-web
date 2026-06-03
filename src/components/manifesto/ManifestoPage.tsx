"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function ManifestoPage() {
  const t = useTranslations("manifesto");
  const p = useTranslations("manifesto_page");

  const values: string[] = t.raw("values");
  const missionPills: string[] = t.raw("mission_pills");
  const visionPills: string[] = t.raw("vision_pills");

  return (
    <div className="manifesto-page">
      {/* ---- back link ---- */}
      <div className="wrap">
        <div className="manifesto-page-back-wrap" data-reveal>
          <Link href="/" className="cap-page-back">
            <span className="cap-page-back-arrow">&larr;</span>
            {p("back")}
          </Link>
        </div>
      </div>

      {/* ---- hero ---- */}
      <section className="manifesto-page-hero">
        <div className="wrap">
          <div className="manifesto-page-hero-inner" data-reveal>
            <div className="section-num">
              <span>{t("num")}</span>
              <span className="nrm">&middot;</span>
              <span className="nrm">{t("label")}</span>
            </div>
            <h1 className="manifesto-page-title">
              {t("title_pre")}
              <em>{t("title_em")}</em>
              {t("title_post")}
            </h1>
            <p className="manifesto-page-lead">{p("hero_lead")}</p>
          </div>
        </div>
      </section>

      {/* ---- story / origin ---- */}
      <section className="manifesto-page-section manifesto-page-story">
        <div className="wrap">
          <div className="manifesto-page-story-grid">
            <div className="manifesto-page-story-label" data-reveal>
              <span className="manifesto-glyph">&loz;</span>
              {p("story_label")}
            </div>
            <div className="manifesto-page-story-content" data-reveal data-d="1">
              <p className="manifesto-page-story-text">{p("story_text")}</p>
              <p className="manifesto-page-story-text">{p("story_text2")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- mission & vision ---- */}
      <section className="manifesto-page-section manifesto-page-mv">
        <div className="wrap">
          <div className="manifesto-page-mv-grid">
            {/* Mission */}
            <article className="manifesto-page-card" data-reveal>
              <div className="manifesto-page-card-head">
                <span className="manifesto-glyph">&loz;</span>
                {t("mission_label")}
              </div>
              <p className="manifesto-page-card-text">
                {t("mission_text_pre")}
                <em>{t("mission_text_em")}</em>
                {t("mission_text_post")}
              </p>
              <div className="manifesto-pills">
                {missionPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </article>

            <div className="manifesto-page-mv-divider" />

            {/* Vision */}
            <article className="manifesto-page-card" data-reveal data-d="1">
              <div className="manifesto-page-card-head">
                <span className="manifesto-glyph">&loz;</span>
                {t("vision_label")}
              </div>
              <p className="manifesto-page-card-text">
                {t("vision_text_pre")}
                <em>{t("vision_text_em")}</em>
                {t("vision_text_post")}
              </p>
              <div className="manifesto-pills">
                {visionPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---- approach ---- */}
      <section className="manifesto-page-section manifesto-page-approach">
        <div className="wrap">
          <div className="manifesto-page-approach-head" data-reveal>
            <div className="section-num">
              <span className="nrm">{p("approach_label")}</span>
            </div>
            <h2 className="manifesto-page-approach-title">
              {p("approach_title_pre")}
              <em>{p("approach_title_em")}</em>
              {p("approach_title_post")}
            </h2>
          </div>

          <div className="manifesto-page-approach-grid">
            {[1, 2, 3].map((n) => (
              <article
                key={n}
                className="manifesto-page-approach-card"
                data-reveal
                data-d={String(n)}
              >
                <div className="manifesto-page-approach-num">{p(`approach${n}_num`)}</div>
                <h3 className="manifesto-page-approach-name">{p(`approach${n}_title`)}</h3>
                <p className="manifesto-page-approach-desc">{p(`approach${n}_desc`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- values ---- */}
      <section className="manifesto-page-section manifesto-page-values-section">
        <div className="wrap">
          <div className="manifesto-page-values-head" data-reveal>
            <h2 className="manifesto-page-values-title">{t("values_label")}</h2>
            <p className="manifesto-page-values-lead">{p("values_lead")}</p>
          </div>

          <div className="manifesto-page-values-grid">
            {values.map((value, i) => (
              <div
                key={value}
                className="manifesto-page-value-card"
                data-reveal
                data-d={String((i % 4) + 1)}
              >
                <span className="manifesto-page-value-idx">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="manifesto-page-value-name">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="manifesto-page-cta">
        <div className="wrap">
          <div className="manifesto-page-cta-inner" data-reveal>
            <h2 className="manifesto-page-cta-title">{p("cta_title")}</h2>
            <p className="manifesto-page-cta-desc">{p("cta_desc")}</p>
            <a className="btn" href="mailto:admin@nomadaops.com">
              {p("cta_button")} <span className="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
