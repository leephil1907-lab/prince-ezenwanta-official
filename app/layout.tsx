import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://prince-ezenwanta-official.onrender.com"),
  title: { default: "De Ezenwanta Dance Band of Africa | Official Website", template: "%s | De Ezenwanta" },
  description: "Discover De Ezenwanta Dance Band of Africa, founded by Prince Udorji Achuka. Explore the music, performances, heritage and booking information.",
  openGraph: { title: "De Ezenwanta Dance Band of Africa", description: "Traditional music. Living heritage. A sound that brings people together.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}