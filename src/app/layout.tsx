import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
  preload: true
});
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: 'swap',
  preload: true
});

export const metadata: Metadata = {
  title: "Hanasta - Orchestrating Digital Futures",
  description: "Hanasta architects the future of digital business. We provide high-impact web development, mobile apps, and digital transformation solutions.",
  keywords: ["Hanasta", "Digital Transformation", "Web Development", "Mobile Apps", "Software House", "Jakarta", "Indonesia", "Tech Consultant", "IT Solution"],
  authors: [{ name: "Hanasta Team" }],
  creator: "Hanasta Artanova",
  metadataBase: new URL("https://hanasta.digital"),
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/favicon-16x16.png",
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    title: "Hanasta - Orchestrating Digital Futures",
    description: "We don't just predict the future. We architect it. Discover premium digital solutions by Hanasta.",
    url: "https://hanasta.digital",
    siteName: "Hanasta",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/favicon/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Hanasta Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanasta - Orchestrating Digital Futures",
    description: "Architecting the future of your digital business.",
    images: ["/favicon/android-chrome-512x512.png"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

import { ContactProvider } from "@/context/ContactContext";
import { SkipToContent } from "@/components/ui/skip-to-content";

// ... existing imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://dl.dropboxusercontent.com" />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.variable, orbitron.variable)}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Hanasta',
              url: 'https://hanasta.digital',
              logo: 'https://hanasta.digital/favicon/android-chrome-512x512.png',
              description: 'Hanasta architects the future of digital business. We provide high-impact web development, mobile apps, and digital transformation solutions.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Batam',
                addressCountry: 'ID',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'hanastadigital@gmail.com',
                contactType: 'Customer Service',
              },
            })
          }}
        />
        <SkipToContent />
        <ContactProvider>
          <Navbar />
          {children}
        </ContactProvider>
      </body>
    </html>
  );
}
