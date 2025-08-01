import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TikTak - Supermarket | Sürətli Çatdırılma",
  description: "TikTak - Sizin üçün seçilmiş məhsullar burada",
  icons: {
    icon: [
      { url: "/tiktak.ico", sizes: "16x16 32x32", type: "image/x-icon" },
      { url: "/tiktak.ico", sizes: "any", type: "image/x-icon" },
    ],
    shortcut: "/tiktak.ico",
    apple: "/tiktak.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Toaster position="top-right" reverseOrder={false} />
        {children}
      </body>
    </html>
  );
}
