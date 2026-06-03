import { setRequestLocale } from "next-intl/server";
import { ManifestoPage } from "@/components/manifesto/ManifestoPage";

export default async function ManifestoRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ManifestoPage />;
}
