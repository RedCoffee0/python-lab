import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REd.Coffee — Darkness Has an Origin",
  description:
    "A new expression of specialty coffee. Traceable lots, thoughtful processing, and experiments from cherry to cup.",
  applicationName: "REd.Coffee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
