import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["300", "400", "500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter-raw" });

export const metadata: Metadata = {
  title: "Premium Transfers | Luxury Chauffeur Service in London",
  description:
    "Book luxury airport transfers, city rides, and chauffeur hire in London. Fixed all-inclusive rates, flight tracking, and vetted professional chauffeurs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables must sit on <html> so the @theme tokens in globals.css can read them.
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
