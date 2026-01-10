import { Geist, Geist_Mono, Outfit, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import site from "@/data/site.json";
import { buildSiteJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata = {
  title: {
    default: site.title,
    template: "%s | YaarScript"
  },
  description: site.description,
  metadataBase: new URL(site.url),
  applicationName: site.name,
  category: "technology",
  creator: site.author.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: site.keywords,
  authors: [{ name: site.author.name, url: site.author.url }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: site.logo, width: site.defaultOgImage.width, height: site.defaultOgImage.height, alt: "YaarScript, the Urdu programming language by Bazil Suhail" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
    images: [site.logo],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = buildSiteJsonLd();

  // <meta name="google-site-verification" content="yw2lbThbcjn36B3nLMMWy7CUBQxk4GblW0fgZgex-oE" />

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <head>
      <meta name="google-site-verification" content="eJPrapFEebf96_ItrVn3qgIERx39hnq9hs3cE0HVbaQ" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased selection:bg-sky-500/30`}
      >
        <Script id="theme-script" strategy="beforeInteractive">
          {`
            (function() {
              const theme = localStorage.getItem('theme');
              const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              
              if (theme === 'dark' || (!theme && prefersDark)) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            })();
          `}
        </Script>
        <Navbar />
        {children} 
      </body>
    </html>
  );
}
