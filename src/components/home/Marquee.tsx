"use client";

import { useTranslations } from "next-intl";

export function Marquee() {
  const t = useTranslations("marquee");
  const items: string[] = t.raw("items");

  return (
    <div className="marquee">
      <div className="marquee-track">
        {/* First set */}
        {items.map((item, i) => (
          <span key={`a-${i}`}>{item}</span>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item, i) => (
          <span key={`b-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
