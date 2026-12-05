import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "NOIR BARBERSHOP — премиальный барбершоп. Искусство мужской стрижки, моделирование бороды и королевское бритьё. Индивидуальный подход к каждому образу.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NOIR BARBERSHOP — премиальный мужской барбершоп",
    template: "%s | NOIR BARBERSHOP",
  },
  description,
  keywords: [
    "барбершоп",
    "мужская стрижка",
    "моделирование бороды",
    "королевское бритьё",
    "NOIR",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
    title: "NOIR BARBERSHOP — стиль, характер, точность",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "NOIR BARBERSHOP",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${display.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal,.line-draw,.rise{opacity:1!important;transform:none!important;animation:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
