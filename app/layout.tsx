import type { Metadata } from "next";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/figtree/wght-italic.css";
import { Toaster } from "@/components/toaster";
import { SiteChrome } from "@/components/site-chrome";
import { WhatsAppFloatButton } from "@/components/whatsapp-float-button";
import "./globals.css";

export const metadata: Metadata = {
  title: "Araliya Villa",
  description: "A private villa retreat by the Indian Ocean.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteChrome>{children}</SiteChrome>
        <WhatsAppFloatButton />
        <Toaster />
      </body>
    </html>
  );
}
