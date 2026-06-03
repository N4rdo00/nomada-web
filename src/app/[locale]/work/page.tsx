import { setRequestLocale } from "next-intl/server";
import { WorkPage } from "@/components/work/WorkPage";

export default async function WorkRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <WorkPage />;
}
