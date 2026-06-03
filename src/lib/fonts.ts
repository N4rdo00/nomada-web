import localFont from "next/font/local";

export const sora = localFont({
  src: "../../public/fonts/Sora-Variable.ttf",
  variable: "--font-sora",
  display: "swap",
  weight: "100 800",
});

export const avenir = localFont({
  src: [
    { path: "../../public/fonts/Avenir-Light.ttf", weight: "300", style: "normal" },
    { path: "../../public/fonts/Avenir-Book.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Avenir-Regular.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/Avenir-Heavy.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/Avenir-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-avenir",
  display: "swap",
});
