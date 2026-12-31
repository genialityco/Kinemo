import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { SITIO } from "@/lib/sitio";
import "./globals.css";
import "./landing.css";
import "@/kinemo/kinemo.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: "KINEMO: juegos y activaciones para eventos empresariales", template: "%s" },
  description: "Experiencias interactivas, juegos, bingo y photobooths para ferias, congresos y celebraciones de empresa en Colombia. Los creamos y los operamos en su evento.",
  // Favicon administrable (Ajustes › Sitio); ver app/site-icon/route.ts.
  icons: { icon: "/site-icon", shortcut: "/site-icon" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
