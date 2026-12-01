import { Inter, Bebas_Neue, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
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

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata = {
  title: "Muntasir Alam Resti — Engineering, Creativity & Identity",
  description: "Editorial portfolio of Muntasir Alam Resti — Frontend & Full-Stack Developer, UI/UX Designer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${playfair.variable} ${bebasNeue.variable}`}
    >
      <body className="antialiased bg-[#F6F6F4] text-[#111111]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
