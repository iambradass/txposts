import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://txposts.com"),
  title: {
    default: "TX POSTS | Professional Sign Post Installation in DFW",
    template: "%s | TX POSTS",
  },
  description:
    "Professional real estate sign post installation, maintenance, and removal serving Tarrant County and the greater Dallas–Fort Worth area. Trusted by 200+ DFW REALTORS®.",
  keywords: [
    "sign post installation",
    "real estate sign post",
    "DFW sign installation",
    "Tarrant County sign post",
    "Fort Worth real estate signs",
  ],
  openGraph: {
    title: "TX POSTS | Professional Sign Post Installation in DFW",
    description:
      "Trusted by 200+ DFW REALTORS®. We install, maintain, and remove your sign posts so you can focus on closing deals.",
    url: "https://txposts.com",
    siteName: "TX POSTS",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#1a3a6e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
