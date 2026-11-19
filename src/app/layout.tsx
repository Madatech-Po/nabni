import type { Metadata } from "next";
import { Cairo, Playpen_Sans_Arabic } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import Providers from "./providers";
import { COLOR_MODE_STORAGE_KEY, DEFAULT_COLOR_MODE } from "@/theme/colorMode";
import "./globals.css";

// UI text (M3 type scale) and the wordmark face, self-hosted by next/font.
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ui",
  display: "swap",
});

const playpen = Playpen_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["800"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "يَنبوع — معلمين ومختصين لطفلك",
  description:
    "يَنبوع يجمع الأسر في الخليج بمعلمين ومختصين موثّقين في التأسيس والنطق وصعوبات التعلم. اطلب ما يحتاجه طفلك واختر العرض الأنسب لك.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The colour-scheme script sets data-mui-color-scheme on <html> before React hydrates (NAB-143).
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${playpen.variable}`} suppressHydrationWarning>
      <body>
        <InitColorSchemeScript defaultMode={DEFAULT_COLOR_MODE} modeStorageKey={COLOR_MODE_STORAGE_KEY} />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
