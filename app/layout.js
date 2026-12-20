import {
  Playfair_Display,
  Cormorant_Garamond,
  Poppins,
  Dancing_Script,
} from "next/font/google";
import { birthdayConfig } from "@/config/birthday";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-handwritten",
  display: "swap",
});

export const metadata = {
  title: birthdayConfig.siteTitle,
  description: birthdayConfig.siteDescription,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} ${dancingScript.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FFF9F3] text-[#4A2E3B] antialiased selection:bg-[#F4BFD2]/60 selection:text-[#4A2E3B] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
