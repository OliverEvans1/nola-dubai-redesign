import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noladubai.com"),
  title: { default: "NOLA Dubai | New Orleans spirit, Dubai soul", template: "%s | NOLA Dubai" },
  description: "NOLA Dubai — New Orleans-inspired food, cocktails, live jazz and two distinct venues at City Walk and JLT.",
  openGraph: { title: "NOLA Dubai", description: "Food, cocktails, live jazz and good times at City Walk and JLT.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main><Footer /></body></html>;
}
