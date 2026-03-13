/* eslint-disable @next/next/no-html-link-for-pages */
// import Link from "next/link";
import Navbar from "./components/Navbar";
import "./globals.css";
import type { RootLayoutProps } from "@/app/types";
import { Albert_Sans, Montserrat_Alternates } from "next/font/google";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
});

const monserratALternates = Montserrat_Alternates({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates",
});

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${monserratALternates.variable} ${albertSans.className}`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
