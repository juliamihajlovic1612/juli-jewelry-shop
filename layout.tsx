import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Julia Jewelry — Online Shop",
  description: "Handmade luxury jewelry by Julia — Essentials, Bling, Pearl Edition and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
