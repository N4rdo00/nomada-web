"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const caps = [
  { key: "cap1", subs: 3 },
  { key: "cap2", subs: 4 },
  { key: "cap3", subs: 4 },
  { key: "cap4", subs: 4 },
] as const;

export function Capabilities() {
  const t = useTranslations("capabilities");
  const [openIdx, setOpenIdx] = useState(0);

  function toggle(i: number) {
    setOpenIdx(prev => (prev === i ? -1 : i));
  }

  return (
    <section id="capabilities" className="section">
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

        {/* ---- capability rows ---- */}
        <div className="cap-list">
          {caps.map((cap, i) => {
            const isOpen = openIdx === i;

            return (
              <div key={cap.key} data-reveal data-d={String(i + 1)}>
                <article
                  className={`cap${isOpen ? " is-open" : ""}`}
                  onClick={() => toggle(i)}
                >
                  <div className="cap-idx">{t(`${cap.key}_idx`)}</div>

                  <h3 className="cap-title">
                    <span className="glyph" />
                    {t(`${cap.key}_title`)}
                  </h3>

                  <p className="cap-desc">{t(`${cap.key}_desc`)}</p>

                  <div className="cap-action">{t(`${cap.key}_action`)}</div>

                  {/* expandable detail panel */}
                  <div className="cap-detail">
                    <div>
                      <div className="cap-detail-inner">
                        {Array.from({ length: cap.subs }, (_, s) => {
                          const subKey = `${cap.key}_sub${s + 1}`;
                          return (
                            <div className="cap-detail-item" key={subKey}>
                              <span className="num">{t(`${subKey}_num`)}</span>
                              <span className="nm">{t(`${subKey}_name`)}</span>
                              <span className="dc">{t(`${subKey}_desc`)}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
