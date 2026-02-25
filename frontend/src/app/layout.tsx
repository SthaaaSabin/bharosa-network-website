import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import AssistantWidget from "@/components/AssistantWidget";
import { Providers } from "@/components/Providers";
import { JsonDB } from "@/lib/json-db";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export async function generateMetadata(): Promise<Metadata> {
  const company = await JsonDB.read("company", {
    name: "Bharosa Network",
    description: "Building trusted digital platforms.",
    seo: {
      defaultTitle: "Bharosa Network | Empowering Digital Economy",
      titleTemplate: "%s | Bharosa Network",
      defaultDescription: "Bharosa Network architects the platforms that drive mobility, commerce, and enterprise efficiency at scale.",
      keywords: ["Bharosa Network", "Technology", "Nepal"]
    }
  });

  return {
    title: {
      default: company?.seo?.defaultTitle || "Bharosa Network",
      template: company?.seo?.titleTemplate || "%s | Bharosa Network",
    },
    description: company?.seo?.defaultDescription || "Building trusted digital platforms.",
    keywords: company?.seo?.keywords || ["Bharosa Network", "Technology"],
    viewport: "width=device-width, initial-scale=1",
    robots: "index, follow",
    openGraph: {
      type: "website",
      siteName: company?.name || "Bharosa Network",
      description: company?.seo?.defaultDescription || "Building trusted digital platforms.",
      title: company?.seo?.defaultTitle || "Bharosa Network",
    }
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <SmoothScroll>
          <Providers>
            {children}
            <AssistantWidget />
          </Providers>
        </SmoothScroll>
      </body>
    </html>
  );
}
