import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Covio — Interior Design Portfolio",
  description: "Create your interior design portfolio in minutes. Showcase projects beautifully and win more clients.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}