import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = "https://sajitha-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sajitha M | Software Developer Portfolio",
  description:
    "Portfolio of Sajitha M showcasing projects, certifications, internships and technical skills as a Software Developer.",
  keywords: [
    "Sajitha M",
    "Software Developer",
    "Java Developer",
    "Python",
    "Portfolio",
    "Computer Science and Business Systems",
  ],
  authors: [{ name: "Sajitha M" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Sajitha M | Software Developer Portfolio",
    description:
      "Portfolio of Sajitha M showcasing projects, certifications, internships and technical skills as a Software Developer.",
    url: siteUrl,
    siteName: "Sajitha M Portfolio",
    type: "website",
    locale: "en_US",
    images: [{ url: "/profile.png", width: 393, height: 523, alt: "Sajitha M" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sajitha M | Software Developer Portfolio",
    description:
      "Portfolio of Sajitha M showcasing projects, certifications, internships and technical skills.",
    images: ["/profile.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
