import { setRequestLocale } from "next-intl/server";
import { CapabilitiesPage } from "@/components/capabilities/CapabilitiesPage";

export default async function CapabilitiesRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CapabilitiesPage />;
}
