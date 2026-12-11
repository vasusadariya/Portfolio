import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local';
import "./globals.css";

const soriaFont = localFont({
  src: "../public/soria-font.ttf",
  variable: "--font-soria",
});

const vercettiFont = localFont({
  src: "../public/Vercetti-Regular.woff",
  variable: "--font-vercetti",
});

const SITE_URL = "https://www.vasusadariya.dev";
const TITLE = "Vasu Sadariya — AI & Backend Engineer";
const DESCRIPTION = "AI & backend engineer building LLM pipelines, agent tooling and scalable APIs. Final-year ECE at NIT Surat (2027), open to SDE, backend and AI engineer roles.";

export const metadata: Metadata = {
  // Without this, Next.js points share images at the *.vercel.app deployment URL.
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Vasu Sadariya", "AI Engineer", "Backend Engineer", "Software Engineer", "Full Stack Developer", "LLM", "Agent Skills", "Next.js", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "NIT Surat", "SVNIT", "Portfolio"],
  authors: [{ name: "Vasu Sadariya", url: SITE_URL }],
  creator: "Vasu Sadariya",
  publisher: "Vasu Sadariya",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Vasu Sadariya — Portfolio",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  verification: {
    google: "pFtOXirAoz2h-GGBqmhrdeQcQBpTRHQpLv7t6HHScxg",
  },
};

// Pinch-zoom is left on (no maximumScale) so people can zoom in to read.
export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vasu Sadariya",
  url: SITE_URL,
  jobTitle: "AI & Backend Engineer",
  email: "mailto:vasu10.nit.dev@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sardar Vallabhbhai National Institute of Technology, Surat",
  },
  sameAs: [
    "https://github.com/vasusadariya",
    "https://www.linkedin.com/in/vasu-sadariya-701630232/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overscroll-y-none">
      <body
        className={`${soriaFont.variable} ${vercettiFont.variable} font-sans antialiased bg-[#111]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
      <GoogleAnalytics gaId={'G-1DSKDK5XDF'}/>
    </html>
  );
}
