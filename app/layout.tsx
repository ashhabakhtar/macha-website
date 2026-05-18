import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MACHA — Pure Ceremonial Matcha from Uji, Japan",
  description: "MACHA sources the finest ceremonial-grade matcha from the legendary gardens of Uji, Kyoto. Hand-picked, shade-grown, stone-milled. Free worldwide shipping over $80.",
  keywords: ["matcha", "ceremonial matcha", "Uji matcha", "Japanese green tea", "buy matcha"],
  openGraph: {
    title: "MACHA — Pure Ceremonial Matcha",
    description: "First-flush Uji ceremonial matcha. Stone-milled. Nitrogen-sealed. Delivered worldwide.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Google Fonts — loaded in <head> to avoid CSS @import conflict with Tailwind v4 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&family=Noto+Serif+JP:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
