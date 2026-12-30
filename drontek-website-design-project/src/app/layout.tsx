import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "DronTek Romania 2028 – Unmanned Systems, Counter-UAS & Aerospace Exhibition",
    template: "%s | DronTek Romania 2028",
  },
  description:
    "DronTek Romania 2028: international exhibition for unmanned systems, counter-UAS and aerospace technology. 10–12 May 2028, ROMEXPO Bucharest. Browse the 2026 archive, catalogue and exhibitor list.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%230a101c'/%3E%3Cpath d='M24 8 40 24 24 40 8 24Z' fill='%23f26b1d'/%3E%3Cpath d='M24 16 32 24 24 32 16 24Z' fill='%230a101c'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: "#0a101c" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
