import type { Metadata } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import Particles from "@/components/Particles";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header/header";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Footer from "@/components/footer/footer";
import { Analytics } from "@vercel/analytics/react";
import ContactTracker from "@/components/contact-tracker";
import Script from "next/script";
import Preloader from "@/components/preloader";
import { config } from "@/data/config";
import MobileTabBar from "@/components/mobile-tab-bar";
import WhatsAppFloat from "@/components/whatsapp-float";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    images: [
      {
        url: config.ogImg,
        width: 800,
        height: 600,
        alt: "Portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    images: [config.ogImg],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={["dark", archivoBlack.className].join(" ")}
      suppressHydrationWarning
    >
      <head>
        {process.env.UMAMI_DOMAIN && (
          <Script defer src={process.env.UMAMI_DOMAIN} data-website-id={process.env.UMAMI_SITE_ID} />
        )}
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Particles
            className="fixed inset-0 -z-10 animate-fade-in"
            quantity={40}
          />
          <Preloader>
            <TooltipProvider>
              <Header />
              {children}
              <Footer />
            </TooltipProvider>
            <WhatsAppFloat />
            <MobileTabBar />
            <Toaster />
          </Preloader>
        </ThemeProvider>
        <Analytics />
        <ContactTracker />
      </body>
    </html>
  );
}