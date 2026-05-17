import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradePilot Journal",
  description: "Cockpit de discipline, performance et gestion du risque pour traders prop firm."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="tradepilot">
      <body>{children}</body>
    </html>
  );
}
