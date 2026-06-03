"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-negro/[0.08] bg-celeste/20 p-12 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-azul/10 text-azul mb-4">
          <CheckCircle2 size={24} />
        </div>
        <p className="text-indigo font-medium">{t("success")}</p>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-negro/[0.12] bg-white focus:border-azul focus:ring-2 focus:ring-azul/15 outline-none transition-all text-indigo placeholder:text-negro/30 text-[15px]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-indigo/70 mb-1.5">
            {t("name")} *
          </label>
          <input type="text" id="name" name="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-indigo/70 mb-1.5">
            {t("company")} *
          </label>
          <input type="text" id="company" name="company" required className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-indigo/70 mb-1.5">
            {t("email")} *
          </label>
          <input type="email" id="email" name="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-indigo/70 mb-1.5">
            {t("phone")}
          </label>
          <input type="tel" id="phone" name="phone" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-indigo/70 mb-1.5">
          {t("service")}
        </label>
        <select id="service" name="service" className={inputClass}>
          <option value="">{t("service_placeholder")}</option>
          <option value="automation">{t("service_automation")}</option>
          <option value="optimization">{t("service_optimization")}</option>
          <option value="integration">{t("service_integration")}</option>
          <option value="other">{t("service_other")}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-indigo/70 mb-1.5">
          {t("message")} *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t("message_placeholder")}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className="text-naranja text-sm">{t("error")}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-naranja text-white text-[15px] font-medium hover:bg-naranja/90 transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        {status === "sending" ? t("sending") : t("submit")}
        <ArrowRight
          size={16}
          className="group-hover:translate-x-0.5 transition-transform"
        />
      </button>
    </form>
  );
}
