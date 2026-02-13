import type { Metadata } from "next";
import "./globals.css";
import {Manrope} from "next/font/google"

export const metadata: Metadata = {
  title: "MiniBaba",
  description: "MiniBaba - eCommerce platform",
};

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap', 
  variable: '--font-manrope', 
});

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {

  return (
    <html lang="en">
      <body className={manrope.className}>
        {children}
      </body>
    </html>
  );
}
