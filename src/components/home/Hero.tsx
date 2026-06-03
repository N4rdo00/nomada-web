"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function Hero() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  // Add is-ready class after mount to trigger line reveal animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.classList.add("is-ready");
    });
  }, []);

  // Orb parallax on mousemove
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${cx * 30}px, ${cy * 20}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${cx * -20}px, ${cy * -15}px)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate(${cx * 15}px, ${cy * 10}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="top" className="hero" ref={sectionRef}>
      {/* Parallax orbs */}
      <div className="hero-orb hero-orb-1" ref={orb1Ref} />
      <div className="hero-orb hero-orb-2" ref={orb2Ref} />
      <div className="hero-orb hero-orb-3" ref={orb3Ref} />

      {/* Beacon isotipo */}
      <div className="hero-beacon">
        <div style={{ width: "100%", height: "100%", animation: "spin 60s linear infinite" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/isotipo-white.svg"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </div>

      <div className="wrap">
        {/* Top bar: tag */}
        <div className="hero-top">
          <div className="tag">{t("tag")}</div>
        </div>

        {/* Main grid */}
        <div className="hero-grid">
          {/* Left: headline */}
          <h1>
            <span className="line">
              <span>{t("h1_line1")}</span>
            </span>
            <span className="line">
              <span>
                <em>{t("h1_line2_em")}</em> {t("h1_line2_post")}
              </span>
            </span>
            <span className="line">
              <span>
                {t("h1_line3_pre")}
                <span className="accent">{t("h1_line3_accent")}</span>
                {t("h1_line3_post")}
              </span>
            </span>
          </h1>

          {/* Right: side text + CTAs */}
          <aside className="hero-side">
            <p>{t("side_text")}</p>
            <div className="hero-actions">
              <a className="btn" href="#contact">
                {t("cta_primary")} <span className="arrow" />
              </a>
              <a className="btn btn-ghost" href="#capabilities">
                {t("cta_secondary")} <span className="arrow" />
              </a>
            </div>
          </aside>
        </div>

        {/* Ticker stats */}
        <div className="hero-ticker">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <div className="v">
                {t(`ticker${i}_value`)}
                <span>{t(`ticker${i}_suffix`)}</span>
              </div>
              <div className="l">{t(`ticker${i}_label`)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="scroll-cue">
        <div className="bar" />
        {t("scroll_cue")}
      </div>
    </section>
  );
}
