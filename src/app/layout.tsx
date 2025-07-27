
import type { Metadata } from "next";
import { Inter, Crimson_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import React from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson-pro",
});

export const metadata: Metadata = {
  title: {
    default: "Sabedoria Cristã para Vida e Negócios",
    template: "%s | Sabedoria Cristã"
  },
  description: "Blog cristão premium com princípios bíblicos para vida, negócios, liderança e família. Conteúdo moderno, responsivo e inspirador.",
  keywords: "sabedoria cristã, princípios bíblicos, negócios cristãos, vida cristã, fé, espiritualidade, liderança cristã, blog cristão, ética, propósito, família, empreendedorismo",
  authors: [{ name: "Julio Joqbay" }],
  openGraph: {
    title: "Sabedoria Cristã para Vida e Negócios",
    description: "Blog cristão premium com princípios bíblicos para vida, negócios, liderança e família.",
    url: "https://www.seublog.com/",
    siteName: "Sabedoria Cristã",
    images: [
      {
        url: "/undraw_bibliophile_sbt0.svg",
        width: 1200,
        height: 630,
        alt: "Sabedoria Cristã para Vida e Negócios"
      }
    ],
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabedoria Cristã para Vida e Negócios",
    description: "Blog cristão premium com princípios bíblicos para vida, negócios, liderança e família.",
    images: ["/undraw_bibliophile_sbt0.svg"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${crimsonPro.variable} font-sans antialiased bg-main text-text`}> 
        <div className="min-h-screen flex flex-col bg-main text-gold">
          <Header />
          <main className="flex-1 bg-main text-gold">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
