"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function ContactPage() {
  const t = useTranslations("contact_page");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO: wire to API
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  return (
    <section className="section" style={{ paddingTop: "160px" }}>
      <div className="wrap">
        {/* Back link */}
        <div style={{ marginBottom: "48px" }}>
          <Link
            href="/"
            className="tag-mute"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            <span style={{ display: "inline-block", transform: "rotate(180deg)" }}>&rarr;</span>
            {t("back")}
          </Link>
        </div>

        {/* Hero header */}
        <div style={{ marginBottom: "80px", maxWidth: "48ch" }}>
          <h1 className="section-title">
            {t("title_pre")}
            <em>{t("title_em")}</em>
            {t("title_post")}
          </h1>
          <p className="section-lead">{t("lead")}</p>
        </div>

        {/* Two-column grid */}
        <div className="contact-grid">
          {/* Left: Contact form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="cp-name">{t("form_name")}</label>
              <input
                type="text"
                id="cp-name"
                name="name"
                required
                autoComplete="name"
              />
            </div>

            <div className="form-field">
              <label htmlFor="cp-company">{t("form_company")}</label>
              <input
                type="text"
                id="cp-company"
                name="company"
                autoComplete="organization"
              />
            </div>

            <div className="form-field">
              <label htmlFor="cp-email">{t("form_email")}</label>
              <input
                type="email"
                id="cp-email"
                name="email"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-field">
              <label htmlFor="cp-service">{t("form_service")}</label>
              <select id="cp-service" name="service" defaultValue="">
                <option value="" disabled>
                  --
                </option>
                <option value="automation">{t("form_service_opt1")}</option>
                <option value="web">{t("form_service_opt2")}</option>
                <option value="integrations">{t("form_service_opt3")}</option>
                <option value="strategy">{t("form_service_opt4")}</option>
                <option value="unsure">{t("form_service_opt5")}</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="cp-message">{t("form_message")}</label>
              <textarea id="cp-message" name="message" required />
            </div>

            {/* Honeypot */}
            <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <button
                type="submit"
                className="btn"
                disabled={status === "sending" || status === "sent"}
                style={
                  status === "sending" || status === "sent"
                    ? { opacity: 0.6, pointerEvents: "none" }
                    : undefined
                }
              >
                {status === "sent"
                  ? "Sent"
                  : status === "sending"
                    ? "..."
                    : t("form_submit")}
                <span className="arrow" />
              </button>
            </div>
          </form>

          {/* Right: Contact info sidebar */}
          <div className="contact-info">
            <h3>{t("info_title")}</h3>

            <div className="contact-info-item">
              <span className="ci-label">{t("label_email")}</span>
              <a href={`mailto:${t("info_email")}`} className="ci-value">
                {t("info_email")}
              </a>
            </div>

            <div className="contact-info-item">
              <span className="ci-label">{t("label_phone")}</span>
              <a href={`tel:${t("info_phone").replace(/\s/g, "")}`} className="ci-value">
                {t("info_phone")}
              </a>
            </div>

            <div className="contact-info-item">
              <span className="ci-label">{t("label_location")}</span>
              <span className="ci-value">{t("info_location")}</span>
            </div>

            <div className="contact-info-item">
              <span className="ci-label">{t("label_availability")}</span>
              <span className="ci-value">{t("info_availability")}</span>
            </div>

            <div
              style={{
                marginTop: "8px",
                paddingTop: "24px",
                borderTop: "1px solid var(--line)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--f-mono)",
                  fontSize: "10.5px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                }}
              >
                {t("info_response")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
