import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "For Ruhu | A Cinematic Journey of Memories & Apologies",
  description: "A heartfelt cinematic space created by Supratim for Ruhu, celebrating memories and taking full responsibility with honesty, hope, and love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-deep-black text-white antialiased selection:bg-glow-purple selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
