import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEFZAOUA DATES | Tunisian Dates, Crafted for the World",
  description: "Premium Tunisian dates, carefully selected and packed for wholesale and international export. Discover NEFZAOUA DATES.",
  metadataBase: new URL("https://n-dates.vercel.app"),
  openGraph: {
    title: "NEFZAOUA DATES",
    description: "The taste of Tunisia. Prepared for the world.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
