"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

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
}

const LOGO_MAP: Record<string, string> = {
  ShipZone: "/clients/shipzone.png",
  Savegre: "/clients/savegre.jpeg",
  Girya: "/clients/girya.png",
  Frutidota: "/clients/frutidota.svg",
  "Quetzal Experts": "/clients/quetzalexperts.png",
  CSM: "/clients/csm.png",
};

export function WorkPage() {
  const t = useTranslations("work");
  const tp = useTranslations("work_page");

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
    },
  ];

  return (
    <div style={{ background: "#0a0a18", minHeight: "100vh" }}>
      {/* Hero header */}
      <section
        className="section"
        style={{
          paddingTop: "180px",
          paddingBottom: "80px",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="wrap">
          <Link
            href="/#work"
            className="tag-mute"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "48px",
            }}
          >
            <span style={{ color: "var(--cian)" }}>&larr;</span>
            {tp("back")}
          </Link>

          <div className="section-head" style={{ marginBottom: "0" }}>
            <div className="section-num">
              <span>{t("num")}</span>{" "}
              <span className="nrm">&middot;</span>{" "}
              <span className="nrm">{t("label")}</span>
            </div>
            <div>
              <h1 className="section-title">
                {t("title_pre")}
                <em>{t("title_em")}</em>
                {t("title_post")}
              </h1>
              <p className="section-lead">{tp("hero_lead")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project case studies */}
      {projects.map((p, i) => {
        const isEven = i % 2 === 1;

        return (
          <section
            key={i}
            className="section"
            style={{
              padding: "80px 0",
              borderBottom: "1px solid var(--line)",
            }}
          >
            <div className="wrap">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "40px",
                  maxWidth: "960px",
                  marginLeft: isEven ? "auto" : "0",
                  marginRight: isEven ? "0" : "auto",
                }}
              >
                {/* Badge + number row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "18px",
                  }}
                >
                  <span className="badge" style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--f-mono)",
                    fontSize: "10.5px",
                    letterSpacing: "0.2em",
                    color: "var(--celeste)",
                    textTransform: "uppercase",
                  }}>
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        background: "var(--cian)",
                        transform: "rotate(45deg)",
                        boxShadow: "0 0 8px var(--cian)",
                        display: "inline-block",
                      }}
                    />
                    {p.badge}
                  </span>
                  <span className="work-num">{p.num}</span>
                </div>

                {/* Client logo */}
                {p.logoSrc && (
                  <div style={{ padding: "24px 0" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.logoSrc}
                      alt={p.logo}
                      style={{
                        maxHeight: "48px",
                        width: "auto",
                        objectFit: "contain",
                        opacity: 0.7,
                        filter: "brightness(0) invert(1)",
                      }}
                    />
                  </div>
                )}

                {/* Title */}
                <h2
                  className="work-name"
                  style={{
                    fontSize: "clamp(32px, 4.5vw, 56px)",
                    lineHeight: "1.05",
                    letterSpacing: "-0.025em",
                    marginBottom: "0",
                  }}
                >
                  {p.namePre}
                  <em>{p.nameEm}</em>
                  {p.namePost ?? ""}
                </h2>

                {/* Meta tags */}
                <div className="work-meta">
                  {p.meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>

                {/* Description */}
                <p
                  className="work-desc"
                  style={{
                    maxWidth: "64ch",
                    fontSize: "16px",
                    lineHeight: "1.65",
                    marginTop: "0",
                  }}
                >
                  {p.desc}
                </p>

                {/* Read case link */}
                <div style={{ paddingTop: "12px" }}>
                  <a
                    className="more"
                    href="#"
                    style={{
                      fontFamily: "var(--f-mono)",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--ink)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "12px",
                      textDecoration: "none",
                      borderBottom: "1px solid var(--line-strong)",
                      paddingBottom: "4px",
                    }}
                  >
                    {t("readCase")}
                    <span style={{ color: "var(--cian)" }}>&nearr;</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA section */}
      <section className="cta-banner">
        <div className="wrap">
          <div className="cta-inner">
            <h2>
              {tp("cta_title")}
            </h2>
            <p>{tp("cta_desc")}</p>
            <div className="row">
              <a className="btn" href="mailto:admin@nomadaops.com">
                {tp("cta_button")}
                <span className="arrow" />
              </a>
            </div>
          </div>
        </div>

        {/* Orbit decoration */}
        <div className="orbit">
          <div className="orbit-ring" />
          <div className="orbit-ring" />
          <div className="orbit-ring" />
        </div>
      </section>
    </div>
  );
}
