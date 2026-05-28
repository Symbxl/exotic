import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Miami Exotic Rentals | Lamborghini, Ferrari, Rolls-Royce & Porsche Rentals",
    template: "%s | Miami Exotic Rentals",
  },
  description:
    "Rent exotic & luxury cars in Miami, Broward and West Palm Beach — Lamborghini Urus, Ferrari F8, Porsche 911 GT3 RS, Rolls-Royce Cullinan and more. Daily, weekend & weekly rates. Free delivery on 3+ day rentals. Call 786-961-0681.",
  keywords: [
    "Miami exotic car rental",
    "luxury car rental Miami",
    "rent Lamborghini Miami",
    "rent Ferrari Miami",
    "Rolls-Royce rental Miami",
    "Porsche GT3 RS rental",
    "exotic car rental Broward",
    "West Palm Beach luxury rental",
    "chauffeur service Miami",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Miami Exotic Rentals | Exotic & Luxury Car Rental",
    description:
      "Lamborghini, Ferrari, Rolls-Royce, Porsche & more — delivered across Miami, Broward and West Palm Beach. Book today: 786-961-0681.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Miami Exotic Rentals",
    description:
      "Rent exotic & luxury cars in Miami, Broward & West Palm Beach. Free delivery on 3+ day rentals.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
