import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Instrument_Sans, JetBrains_Mono, Reem_Kufi } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/context/QueryProvider";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ServerWakeNotice } from "@/components/layout/ServerWakeNotice";

// Brand fonts, self-hosted at build time. The variable names are the ones the brand kit's
// font stacks read (@aurynix/brand). Only the body font is preloaded.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], preload: false }); // headings
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] }); // body, UI
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], preload: false }); // code
const reem = Reem_Kufi({ variable: "--font-reem", subsets: ["arabic"], weight: ["500", "700"], preload: false }); // Arabic headings
const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-plex-ar", subsets: ["arabic"], weight: ["400", "500", "600", "700"], preload: false }); // Arabic body
const fonts = [bricolage, instrument, jetbrains, reem, plexArabic].map((font) => font.variable).join(" ");

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexus.aurynix.dev";
const DESCRIPTION =
  "An AI business assistant that answers from your own documents, and drafts emails and books meetings in Gmail and Google Calendar — with your approval for every action.";

export const metadata: Metadata = {
  // Absolute URLs for the share image and canonical link.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aurynix Nexus",
    template: "%s — Aurynix Nexus",
  },
  description: DESCRIPTION,
  applicationName: "Aurynix Nexus",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Aurynix Nexus",
    title: "Aurynix Nexus",
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurynix Nexus",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fonts} h-full`}
    >
      <body suppressHydrationWarning className="h-full bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <QueryProvider>
            <AuthProvider>{children}</AuthProvider>
            <ServerWakeNotice />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
