import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Obanor Tehilla | FinTech, ML & Data Analytics",
  description:
    "FinTech graduate specialising in machine learning and financial data analytics. ML pipelines, AI inference, automation with Python, FastAPI & Docker.",
  keywords: ["FinTech", "machine learning", "data analytics", "Python", "FastAPI", "Docker", "ML", "NLP", "XGBoost", "London"],
  openGraph: {
    title: "Obanor Tehilla | Portfolio",
    description: "FinTech, ML & Data Analytics — Python, FastAPI, Docker, XGBoost, NLP.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
        {children}
      </body>
    </html>
  );
}
