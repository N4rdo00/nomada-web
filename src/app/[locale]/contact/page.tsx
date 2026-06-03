import { setRequestLocale } from "next-intl/server";
import { ContactPage } from "@/components/contact/ContactPage";

export default async function ContactRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ContactPage />;
}
