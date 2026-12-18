import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const publicSans = localFont({
  src: "./fonts/public-sans.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  title: { default: "FIELDNOTES", template: "%s | FIELDNOTES" },
  description:
    "Interactive portfolio concept for design decision tracking. Birch Street House and its records are fictional sample data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={publicSans.variable}>
      <body>{children}</body>
    </html>
  );
}
