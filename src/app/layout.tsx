import type { Metadata } from "next";
import { sora, avenir } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nomada Operations",
    template: "%s | Nomada Operations",
  },
  description:
    "Soluciones tecnológicas y operativas para impulsar el crecimiento de tu negocio.",
  icons: {
    icon: "/logos/isotipo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${avenir.variable}`}>
      <body className="min-h-screen flex flex-col font-body antialiased">
        {children}
      </body>
    </html>
  );
}
