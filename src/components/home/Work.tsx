"use client";

import { useTranslations } from "next-intl";

interface Project {
  badge: string;
  num: string;
  namePre: string;
  nameEm: string;
  namePost?: string;
  meta: string[];
  desc: string;
  logo: string;
  logoSrc: string;
  span: string;
}

const LOGO_MAP: Record<string, string> = {
  ShipZone: "/clients/shipzone.png",
  Savegre: "/clients/savegre.jpeg",
  Girya: "/clients/girya.png",
  Frutidota: "/clients/frutidota.svg",
  "Quetzal Experts": "/clients/quetzalexperts.png",
  CSM: "/clients/csm.png",
};

export function Work() {
  const t = useTranslations("work");

  const projects: Project[] = [
    {
      badge: t("project1_badge"),
      num: t("project1_num"),
      namePre: t("project1_name_pre"),
      nameEm: t("project1_name_em"),
      meta: t.raw("project1_meta"),
      desc: t("project1_desc"),
      logo: t("project1_logo"),
      logoSrc: LOGO_MAP[t("project1_logo")] ?? "",
      span: "col-7",
    },
    {
      badge: t("project2_badge"),
      num: t("project2_num"),
      namePre: t("project2_name_pre"),
      nameEm: t("project2_name_em"),
      meta: t.raw("project2_meta"),
      desc: t("project2_desc"),
      logo: t("project2_logo"),
      logoSrc: LOGO_MAP[t("project2_logo")] ?? "",
      span: "col-5",
    },
    {
      badge: t("project3_badge"),
      num: t("project3_num"),
      namePre: t("project3_name_pre"),
      nameEm: t("project3_name_em"),
      namePost: t("project3_name_post"),
      meta: t.raw("project3_meta"),
      desc: t("project3_desc"),
      logo: t("project3_logo"),
      logoSrc: LOGO_MAP[t("project3_logo")] ?? "",
      span: "col-4",
    },
    {
      badge: t("project4_badge"),
      num: t("project4_num"),
      namePre: t("project4_name_pre"),
      nameEm: t("project4_name_em"),
      namePost: t("project4_name_post"),
      meta: t.raw("project4_meta"),
      desc: t("project4_desc"),
      logo: t("project4_logo"),
      logoSrc: LOGO_MAP[t("project4_logo")] ?? "",
      span: "col-4",
    },
    {
      badge: t("project5_badge"),
      num: t("project5_num"),
      namePre: t("project5_name_pre"),
      nameEm: t("project5_name_em"),
      namePost: t("project5_name_post"),
      meta: t.raw("project5_meta"),
      desc: t("project5_desc"),
      logo: t("project5_logo"),
      logoSrc: LOGO_MAP[t("project5_logo")] ?? "",
      span: "col-4",
    },
    {
      badge: t("project6_badge"),
      num: t("project6_num"),
      namePre: t("project6_name_pre"),
      nameEm: t("project6_name_em"),
      namePost: t("project6_name_post"),
      meta: t.raw("project6_meta"),
      desc: t("project6_desc"),
      logo: t("project6_logo"),
      logoSrc: LOGO_MAP[t("project6_logo")] ?? "",
      span: "col-8",
    },
  ];

  return (
    <section id="work" className="section">
      <div className="wrap">
        {/* Section header */}
        <div className="section-head" data-reveal>
          <div className="section-num">
            <span>{t("num")}</span>{" "}
            <span className="nrm">&middot;</span>{" "}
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

        {/* Project grid */}
        <div className="work">
          {projects.map((p, i) => (
            <article
              key={i}
              className={`work-card card-reverse ${p.span}`}
              data-reveal
              {...(i > 0 ? { "data-d": String(Math.min(i, 5)) } : {})}
            >
              <div className="reverse-cover">
                {p.logoSrc && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logoSrc} alt={p.logo} />
                )}
              </div>

              <div className="work-head">
                <span className="badge">
                  <span className="dot" />
                  {p.badge}
                </span>
                <span className="work-num">{p.num}</span>
              </div>

              <div className="work-body">
                <h3 className="work-name">
                  {p.namePre}
                  <em>{p.nameEm}</em>
                  {p.namePost ?? ""}
                </h3>
                <div className="work-meta">
                  {p.meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <p className="work-desc">{p.desc}</p>
              </div>

              <div className="work-foot">
                <a className="more" href="#">
                  {t("readCase")}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
