import type { Metadata } from "next";
import { Manrope, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/context/QueryProvider";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ServerWakeNotice } from "@/components/layout/ServerWakeNotice";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Manrope has no Arabic letters. Listed after it in --font-sans, so it only
// draws Arabic text; not preloaded, because most pages never show any.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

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
      className={`${manrope.variable} ${jetbrainsMono.variable} ${plexArabic.variable} h-full`}
    >
      <body suppressHydrationWarning className="h-full bg-background text-foreground antialiased">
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
