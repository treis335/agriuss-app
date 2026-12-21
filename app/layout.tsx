import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agriusseira 2027 — O mundo da agricultura encontra-se aqui",
  description:
    "Uma feira para aproximar pessoas, máquinas, produtores e ideias agrícolas. Usseira, Óbidos — 2027.",
  applicationName: "Agriusseira 2027",
  openGraph: {
    title: "Agriusseira 2027",
    description: "O mundo da agricultura encontra-se aqui.",
    type: "website",
    locale: "pt_PT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
