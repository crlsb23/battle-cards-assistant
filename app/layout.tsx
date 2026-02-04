import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Battle Cards Assistant",
  description: "AI-powered sales battle cards for competitive intelligence",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
