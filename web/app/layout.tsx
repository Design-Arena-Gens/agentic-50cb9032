import type { Metadata } from "next";
import {
  Inter,
  Playfair_Display as PlayfairDisplay,
  Fira_Code as FiraCode,
} from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const playfair = PlayfairDisplay({
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const firaCode = FiraCode({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Part VIII — Laurent Series Masterclass",
  description:
    "An intuitive, first-principles learning experience exploring convergence of Laurent series and contour integration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} ${firaCode.variable} font-body`}
      >
        {children}
      </body>
    </html>
  );
}
