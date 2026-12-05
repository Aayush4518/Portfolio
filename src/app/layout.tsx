
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";

import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import JsonLd from "@/components/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const aeruno = localFont({
  src: "../../public/aeruno/AERUNO-Trial.otf",
  variable: "--font-aeruno",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aayushdevfolio.vercel.app"),

  title: {
    default: "Aayush Singh | Software Developer",
    template: "%s | Aayush Singh",
  },

  description:
    "I'm Aayush Singh, a software developer building modern web applications, full-stack projects and working closely on distributed systems and cloud powered projects.",

  keywords: [
    "Aayush Singh",
    "Aayush Singh Portfolio",
    "Aayush Singh Developer",
    "Aayush Singh Software Developer",
    "Aayush Singh Bangalore",
    "Aayush Singh Bengaluru",
    "Software Developer",
    "Web Developer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Development",
    "Cloud Computing",
  ],

  authors: [{ name: "Aayush Singh" }],
  creator: "Aayush Singh",
  applicationName: "Aayush Singh Portfolio",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Aayush Singh Portfolio",
    title: "Aayush Singh | Software Developer",
    description:
      "Explore Aayush Singh's portfolio, software projects, web development work and technical experiments.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aayush Singh - Software Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Aayush Singh | Software Developer",
    description:
      "Building modern web applications and cloud-powered systems.",
    creator: "@aayush",
    images: ["/og-image.png"],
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

  verification: {
    google: "FwcMpT2gilEoGyHuXGI0ebPuCfzpq6Zvaq5r76-lV54",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/hero-image.png"
          fetchPriority="high"
        />
        <JsonLd />
      </head>

      <body
        className={`${inter.variable} ${manrope.variable} ${aeruno.variable} antialiased`}
      >
        <CustomCursor />

        <SmoothScroll>{children}</SmoothScroll>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9E5VV3ZX8Y"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9E5VV3ZX8Y');
          `}
        </Script>

        {/* Umami Analytics */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="5d7091f1-4fa2-45df-a9a7-b7708f0b7f65"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
