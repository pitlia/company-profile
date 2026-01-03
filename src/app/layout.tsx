import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "PT Unggul Mediatama Indonesia - Solusi Media & Teknologi",
  description: "Solusi Media & Teknologi Terdepan untuk Bisnis Anda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${plusJakarta.variable} antialiased font-sans bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
