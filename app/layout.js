import { Inter, Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata = {
  title: "Muntasir Alam Resti — Creative Developer & Designer",
  description: "Interactive portfolio of Muntasir Alam Resti — Frontend & Full-Stack Developer.",
  verification: {
    google: "KvGvJ6umQvrJCrNRpT6aATJMFxkioy50bEOR6SgDlgg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${bebasNeue.variable}`}
    >
      <body className="antialiased bg-[#050507] text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
