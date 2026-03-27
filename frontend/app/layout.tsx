import type { Metadata } from "next";
import "./globals.css";
import SofiaChat from "@/components/SofiaChat";

export const metadata: Metadata = {
  title: "Next Jr. by NBG",
  description: "Youth banking app for ages 8–17 by National Bank of Greece",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el">
      <body className="antialiased min-h-screen bg-background text-foreground">
        {children}
        <SofiaChat />
      </body>
    </html>
  );
}
