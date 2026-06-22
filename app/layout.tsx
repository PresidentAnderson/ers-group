import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERS Group — Reliable Solutions, Delivered",
  description:
    "ERS Group partners with organizations to deliver dependable, results-driven solutions across strategy, operations, and technology.",
  openGraph: {
    title: "ERS Group — Reliable Solutions, Delivered",
    description:
      "ERS Group partners with organizations to deliver dependable, results-driven solutions across strategy, operations, and technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
