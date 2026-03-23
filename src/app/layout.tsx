import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Tense Navigator - Master English Tenses",
  description: "An interactive English tense learning app focusing on irregular verbs with three distinct exercise types",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-mesh">
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
