import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kuwar Vishwajeet Singh — Engineering Student & AI Developer",
  description:
    "The portfolio of Kuwar Vishwajeet Singh, an engineering student exploring AI and building thoughtful digital experiences.",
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
