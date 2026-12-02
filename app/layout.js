import { Inter, Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const SITE_URL = "https://muntasiralamresti.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muntasir Alam Resti — Full-Stack & UI Developer",
    template: "%s | Muntasir Alam Resti",
  },
  description:
    "Portfolio of Muntasir Alam Resti, a Frontend & Full-Stack Developer and UI/UX Designer from Dhaka, Bangladesh. Building modern Next.js, React, and MongoDB web apps under CLICK2IT BD.",
  keywords: [
    "Muntasir Alam Resti",
    "Muntasir Resti",
    "Full-Stack Developer Bangladesh",
    "Frontend Developer Dhaka",
    "Next.js Developer",
    "React Developer",
    "UI/UX Designer Bangladesh",
    "CLICK2IT BD",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Muntasir Alam Resti", url: SITE_URL }],
  creator: "Muntasir Alam Resti",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Muntasir Alam Resti",
    title: "Muntasir Alam Resti — Full-Stack & UI Developer",
    description:
      "Frontend & Full-Stack Developer and UI/UX Designer crafting fast, modern web applications with Next.js, React, and MongoDB.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Muntasir Alam Resti — Full-Stack & UI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muntasir Alam Resti — Full-Stack & UI Developer",
    description:
      "Frontend & Full-Stack Developer and UI/UX Designer from Dhaka, Bangladesh.",
    images: ["/og-image.jpg"],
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
    google: "KvGvJ6umQvrJCrNRpT6aATJMFxkioy50bEOR6SgDlgg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muntasir Alam Resti",
  url: SITE_URL,
  image: `${SITE_URL}/muntasir.png`,
  jobTitle: "Full-Stack & UI Developer",
  worksFor: {
    "@type": "Organization",
    name: "CLICK2IT BD",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: ["https://github.com/muntasiralamresti-official"],
  knowsAbout: [
    "Next.js",
    "React",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "Firebase",
    "UI/UX Design",
    "Tailwind CSS",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${bebasNeue.variable}`}
    >
      <body className="antialiased bg-[#050507] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
