import type { Metadata } from "next";
import { inter, playfair } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kevin Jordi - Portfolio",
  description: "Building modern digital products through structured, intentional design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased bg-[--background] text-[--foreground]">
        {children}
      </body>
    </html>
  );
}
