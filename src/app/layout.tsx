import type { Metadata } from "next";
import { Playfair_Display, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sabja Shrestha — Broadcast Collective",
  description:
    "Interactive retro broadcast portfolio of Sabja Shrestha — BCsIT student at Softwarica College, Front-End Developer Intern at Going Genius, artist & guitarist in Kathmandu.",
  authors: [{ name: "Sabja Shrestha" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jetbrainsMono.variable} ${jakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#C6C7C9] text-[#1A1410] font-sans selection:bg-[#C84B31]/20 selection:text-[#1A1410]">
        {children}
      </body>
    </html>
  );
}
