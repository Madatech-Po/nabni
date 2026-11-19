import type { Metadata } from "next";
import { Cairo, Playpen_Sans_Arabic } from "next/font/google";
import Providers from "./providers";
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
  title: "Nabni - Foundation Teachers",
  description: "Connect with the best foundation teachers in Egypt",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${playpen.variable}`}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
