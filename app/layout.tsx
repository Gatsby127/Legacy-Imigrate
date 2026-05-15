import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});
const instrument = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Borderless Law — иммиграция в США без границ",
  description:
    "Лицензированные US-адвокаты помогают переехать в США: убежище, грин-карта, K-1, F-1, H-1B, EB-1/EB-2. Полное юридическое сопровождение от консультации до Green Card.",
  keywords: [
    "иммиграция в США",
    "адвокат по иммиграции",
    "грин-карта",
    "политическое убежище",
    "K-1 виза",
    "EB-1 EB-2 NIW",
  ],
  openGraph: {
    title: "Borderless Law — мир без границ",
    description: "US-адвокаты по иммиграции. Полный спектр виз и легализации в США.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
