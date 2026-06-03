"use client";

import { useTranslations } from "next-intl";

export function Manifesto() {
  const t = useTranslations("manifesto");
  const missionPills: string[] = t.raw("mission_pills");
  const visionPills: string[] = t.raw("vision_pills");
  const values: string[] = t.raw("values");

  return (
    <section id="manifesto" className="manifesto">
      {/* Background isotipo */}
      <div className="manifesto-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/isotipo-white.svg"
          alt=""
          style={{
            width: "100%",
            height: "100%",
            animation: "spin 80s linear infinite",
          }}
        />
      </div>

      <div className="wrap">
        <div className="manifesto-head" data-reveal>
          <div className="section-num">
            <span>{t("num")}</span>{" "}
            <span className="nrm">&middot;</span>{" "}
            <span className="nrm">{t("label")}</span>
          </div>
          <h2 className="manifesto-eyebrow">
            {t("title_pre")}
            <em>{t("title_em")}</em>
            {t("title_post")}
          </h2>
        </div>

        <div className="manifesto-grid">
          {/* Mission card */}
          <article className="manifesto-card" data-reveal>
            <div className="manifesto-card-head">
              <span className="manifesto-glyph">&#9670;</span> {t("mission_label")}
            </div>
            <p className="manifesto-text">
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

          <div className="manifesto-divider" />

          {/* Vision card */}
          <article className="manifesto-card" data-reveal data-d="1">
            <div className="manifesto-card-head">
              <span className="manifesto-glyph">&#9670;</span> {t("vision_label")}
            </div>
            <p className="manifesto-text">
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

        {/* Operating principles */}
        <div className="manifesto-values" data-reveal>
          <div className="manifesto-values-label">{t("values_label")}</div>
          <ul>
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
