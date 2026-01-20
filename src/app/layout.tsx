import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AssistantWidget from "@/components/AssistantWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bharosa Network Pvt Ltd",
  description: "Building trusted digital platforms across mobility, commerce, and enterprise systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        {children}
        <AssistantWidget />
      </body>
    </html>
  );
}
