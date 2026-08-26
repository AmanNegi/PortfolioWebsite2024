import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    // The bare name is shared with several other people; the descriptor is what
    // tells a search engine which Aman Negi this is.
    default: `${DATA.name} — Software Engineer at Simbian`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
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
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

// Person schema, so a name search can resolve to a knowledge panel rather than
// just a blue link. Built from DATA so it can't drift from the rendered page.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  image: `${DATA.url}${DATA.avatarUrl}`,
  description: DATA.description,
  email: DATA.contact.email,
  jobTitle: DATA.work[0].title,
  worksFor: { "@type": "Organization", name: DATA.work[0].company },
  address: { "@type": "PostalAddress", addressLocality: DATA.location },
  alumniOf: DATA.education.map((school) => ({
    "@type": "EducationalOrganization",
    name: school.school,
  })),
  knowsAbout: DATA.skills,
  sameAs: Object.values(DATA.contact.social)
    .map((social) => social.url)
    .filter((url) => url !== "#"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="t3oDvPWCec3y-nOBZ2f9AanYRNF0qpNK-q8xeoX2Elk" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased max-w-2xl mx-auto py-12 sm:py-24 px-6",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            {children}
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
