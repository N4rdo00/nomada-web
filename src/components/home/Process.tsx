"use client";

import { useTranslations } from "next-intl";

const phases = [1, 2, 3, 4] as const;

export function Process() {
  const t = useTranslations("process");

  return (
    <section id="process" className="section process-section">
      <div className="wrap">
        {/* ---- header ---- */}
        <div className="section-head" data-reveal>
          <div className="section-num">
            <span>{t("num")}</span>
            <span className="nrm">&middot;</span>
            <span className="nrm">{t("label")}</span>
          </div>
          <div>
            <h2 className="section-title">
              {t("title_pre")}
              <em>{t("title_em")}</em>
              {t("title_post")}
            </h2>
            <p className="section-lead">{t("lead")}</p>
          </div>
        </div>

        {/* ---- phase cards ---- */}
        <div className="process-grid">
          {phases.map((n) => (
            <article
              key={n}
              className="step"
              data-reveal
              data-d={String(n)}
            >
              <div className="step-n">
                <span>{t(`phase${n}_num`)}</span>
                <span className="dot" />
              </div>

              <h3 className="step-t">{t(`phase${n}_title`)}</h3>

              <p className="step-d">{t(`phase${n}_desc`)}</p>

              <div className="step-spec">
                <span>{t(`phase${n}_spec_label`)}</span>
                <span>{t(`phase${n}_spec_value`)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
