"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useCallback } from "react";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function useCounter(target: number, duration = 1600) {
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el || counted.current) return;
    counted.current = true;

    const isFloat = !Number.isInteger(target);
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = target * easeOutCubic(progress);

      el.textContent = isFloat ? value.toFixed(1) : String(Math.round(value));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = isFloat ? target.toFixed(1) : String(target);
      }
    };

    requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animate]);

  return ref;
}

interface StatDef {
  idx: string;
  value: number;
  suffix: string;
  label: string;
}

export function Stats() {
  const t = useTranslations("stats");

  const stats: StatDef[] = [
    {
      idx: t("stat1_idx"),
      value: parseFloat(t("stat1_value")),
      suffix: t("stat1_suffix"),
      label: t("stat1_label"),
    },
    {
      idx: t("stat2_idx"),
      value: parseFloat(t("stat2_value")),
      suffix: t("stat2_suffix"),
      label: t("stat2_label"),
    },
    {
      idx: t("stat3_idx"),
      value: parseFloat(t("stat3_value")),
      suffix: t("stat3_suffix"),
      label: t("stat3_label"),
    },
    {
      idx: t("stat4_idx"),
      value: parseFloat(t("stat4_value")),
      suffix: t("stat4_suffix"),
      label: t("stat4_label"),
    },
  ];

  return (
    <section id="stats" className="stats section">
      <div className="wrap">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatCell key={i} stat={s} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCell({ stat, delay }: { stat: StatDef; delay: number }) {
  const counterRef = useCounter(stat.value);

  return (
    <div
      className="stat-cell"
      data-reveal
      {...(delay > 0 ? { "data-d": String(delay) } : {})}
    >
      <div className="tag-mute">{stat.idx}</div>
      <div className="stat-v">
        <span ref={counterRef}>0</span>
        <span className="unit">{stat.suffix}</span>
      </div>
      <div className="stat-l">{stat.label}</div>
    </div>
  );
}
