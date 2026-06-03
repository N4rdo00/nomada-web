"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const caps = [
  { key: "cap1", subs: 3 },
  { key: "cap2", subs: 4 },
  { key: "cap3", subs: 4 },
  { key: "cap4", subs: 4 },
] as const;

export function CapabilitiesPage() {
  const t = useTranslations("capabilities");
  const tp = useTranslations("capabilities_page");

  return (
    <>
      {/* ---- Hero header ---- */}
      <section className="cap-page-hero section">
        <div className="wrap">
          <Link href="/" className="cap-page-back" data-reveal>
            <span className="cap-page-back-arrow">&larr;</span>
            {tp("back")}
          </Link>

          <div className="section-head" data-reveal>
            <div className="section-num">
              <span>{t("num")}</span>
              <span className="nrm">&middot;</span>
              <span className="nrm">{t("label")}</span>
            </div>
            <div>
              <h1 className="section-title">
                {t("title_pre")}
                <em>{t("title_em")}</em>
                {t("title_post")}
              </h1>
              <p className="section-lead">{t("lead")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Capability detail sections ---- */}
      {caps.map((cap, i) => (
        <section
          key={cap.key}
          className="cap-page-section section"
          data-reveal
          data-d={String(i + 1)}
        >
          <div className="wrap">
            {/* Capability header */}
            <div className="cap-page-header">
              <span className="cap-page-idx">{t(`${cap.key}_idx`)}</span>
              <div className="cap-page-header-content">
                <h2 className="cap-page-name">
                  <span className="cap-page-glyph" />
                  {t(`${cap.key}_title`)}
                </h2>
                <p className="cap-page-desc">{t(`${cap.key}_desc`)}</p>
              </div>
            </div>

            {/* Sub-items grid */}
            <div className="cap-page-grid">
              {Array.from({ length: cap.subs }, (_, s) => {
                const subKey = `${cap.key}_sub${s + 1}`;
                return (
                  <div className="cap-detail-item" key={subKey} data-reveal data-d={String(s + 1)}>
                    <span className="num">{t(`${subKey}_num`)}</span>
                    <span className="nm">{t(`${subKey}_name`)}</span>
                    <span className="dc">{t(`${subKey}_desc`)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* ---- CTA ---- */}
      <section className="cap-page-cta section" data-reveal>
        <div className="wrap">
          <div className="cap-page-cta-inner">
            <h2 className="cap-page-cta-title">{tp("cta_title")}</h2>
            <p className="cap-page-cta-desc">{tp("cta_desc")}</p>
            <a href="#contact" className="btn">
              {tp("cta_button")}
              <span className="arrow" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
