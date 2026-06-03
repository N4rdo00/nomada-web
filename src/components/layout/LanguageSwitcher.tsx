"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: "es" | "en") {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className={cn("flex items-center text-sm", className)}>
      <button
        onClick={() => switchLocale("es")}
        className={cn(
          "px-2 py-1 rounded-l-md border border-r-0 border-white/15 transition-colors cursor-pointer",
          locale === "es"
            ? "bg-white/10 text-white font-medium"
            : "text-white/40 hover:text-white/60"
        )}
      >
        ES
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={cn(
          "px-2 py-1 rounded-r-md border border-white/15 transition-colors cursor-pointer",
          locale === "en"
            ? "bg-white/10 text-white font-medium"
            : "text-white/40 hover:text-white/60"
        )}
      >
        EN
      </button>
    </div>
  );
}
