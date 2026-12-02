import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { ThemeProvider } from "@/context/ThemeContext";
import { SITE_URL, LOCAL_KEYWORDS, SHARE_IMAGE, siteJsonLd, jsonLdString } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
});

const SHARE_TITLE = "Tekktopia | Tech Company in Lagos, Nigeria";
const SHARE_DESC =
  "Software development, IT support, cybersecurity, cloud and Microsoft 365 services from Lagos, Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tekktopia | Tech Company in Lagos, Nigeria — Software, IT Support & Cloud",
    template: "%s | Tekktopia",
  },
  description:
    "Tekktopia is a technology company in Lagos, Nigeria. We build custom software, web and mobile apps, and provide managed IT support, cybersecurity, cloud and Microsoft 365 services for Nigerian businesses.",
  keywords: LOCAL_KEYWORDS,
  applicationName: "Tekktopia",
  authors: [{ name: "Tekktopia Limited", url: SITE_URL }],
  creator: "Tekktopia Limited",
  publisher: "Tekktopia Limited",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "Tekktopia",
    title: SHARE_TITLE,
    description: SHARE_DESC,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@tekktopialtd",
    title: SHARE_TITLE,
    description: SHARE_DESC,
    images: [SHARE_IMAGE],
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to verify Google Search Console by meta tag.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} overflow-x-hidden`}>
      <head>
      <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.classList.add(theme);
                } catch (e) {}
              })();
            `,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(siteJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-blue selection:text-white overflow-x-hidden">
        <ThemeProvider>
          <ScrollProgress />
          <Navigation />
          <main className="flex-grow overflow-x-hidden">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
