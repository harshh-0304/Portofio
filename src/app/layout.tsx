import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harsh Jadav — Software Engineer | Backend, FinTech & AI Systems",
  description:
    "Harsh Jadav is a Software Engineer based in Ahmedabad, India specializing in TypeScript, Python, idempotent backend ledgers, edge-serverless platforms, application security, and production AI systems.",
  keywords: [
    "Harsh Jadav",
    "Software Engineer",
    "Backend Engineer",
    "Full Stack Developer",
    "FinTech Backend",
    "TypeScript",
    "Python",
    "NestJS",
    "FastAPI",
    "Next.js",
    "PostgreSQL",
    "Cloudflare Workers",
    "AWS",
    "AI Systems",
    "Application Security",
    "Ahmedabad Developer",
    "India Software Engineer",
  ],
  authors: [{ name: "Harsh Jadav", url: "https://www.harshjadav.com" }],
  creator: "Harsh Jadav",
  metadataBase: new URL("https://harsh-jadav.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harsh-jadav.vercel.app",
    title: "Harsh Jadav — Software Engineer | Backend, FinTech & AI Systems",
    description:
      "Software Engineer based in Ahmedabad, India specializing in TypeScript, Python, idempotent payment ledgers, edge-serverless platforms, security auditing, and applied AI pipelines.",
    siteName: "HARSH.OS — Harsh Jadav",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Jadav — Software Engineer | Backend, FinTech & AI Systems",
    description:
      "Software Engineer specializing in idempotent backend systems, edge platforms, security hardening, and production AI pipelines in TypeScript and Python.",
    creator: "@harshjadav",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#030A0E",
};

const GA_MEASUREMENT_ID = "G-7HMY8VCM6N";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Harsh Jadav",
  url: "https://www.harshjadav.com",
  jobTitle: "Software Engineer",
  description:
    "Software Engineer specializing in TypeScript, Python, idempotent backend ledgers, edge-serverless platforms, application security, and production AI systems.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  knowsAbout: [
    "TypeScript",
    "Python",
    "NestJS",
    "FastAPI",
    "Django",
    "Next.js",
    "PostgreSQL",
    "Cloudflare Workers",
    "Docker",
    "Application Security",
    "AI Engineering",
    "Distributed Systems",
  ],
  sameAs: [
    "https://www.harshjadav.com",
    "https://github.com/harshh-0304",
    "https://www.linkedin.com/in/harshh33/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "HARSH.OS — Harsh Jadav",
  url: "https://harsh-jadav.vercel.app",
  author: {
    "@type": "Person",
    name: "Harsh Jadav",
    url: "https://www.harshjadav.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased overflow-x-hidden">
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });`}
        </Script>
      </body>
    </html>
  );
}
