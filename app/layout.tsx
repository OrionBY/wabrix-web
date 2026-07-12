import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./motion.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://wabrix.io"),
  title: { default: "Wabrix | Automatización comercial", template: "%s | Wabrix" },
  description: "WhatsApp, agenda e inteligencia artificial para convertir consultas en clientes.",
  openGraph: { title: "Wabrix — Convertimos consultas en clientes", description: "Automatización comercial para negocios reales.", type: "website", locale: "es_AR", images: [{ url: "/og.png", width: 1732, height: 908, alt: "Wabrix — Convertimos consultas en clientes" }] },
  twitter: { card: "summary_large_image", title: "Wabrix — Convertimos consultas en clientes", description: "Automatización comercial para negocios reales.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${geist.variable} ${mono.variable}`}>{children}</body></html>;
}
