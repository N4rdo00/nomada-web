import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Capabilities } from "@/components/home/Capabilities";
import { Process } from "@/components/home/Process";
import { Manifesto } from "@/components/home/Manifesto";
import { Work } from "@/components/home/Work";
import { Stats } from "@/components/home/Stats";
import { CTA } from "@/components/home/CTA";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Marquee />
      <Capabilities />
      <Process />
      <Manifesto />
      <Work />
      <Stats />
      <CTA />
    </>
  );
}
