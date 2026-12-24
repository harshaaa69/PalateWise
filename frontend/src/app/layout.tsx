import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PalateWise",
  description: "A Personalized Food Discovery and Preference Management Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}