import { setRequestLocale } from "next-intl/server";
import { MethodPage } from "@/components/method/MethodPage";

export default async function MethodRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <MethodPage />;
}
