import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://jahnavi-velala.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jahnavi Velala | Aspiring Data Analyst & Python Developer",
  description:
    "Portfolio of Jahnavi Velala — B.Tech Computer Science and Engineering graduate (2026) passionate about Data Analytics, Python, MySQL, Machine Learning, and practical software projects.",
  keywords: [
    "Jahnavi Velala",
    "Data Analyst Portfolio",
    "Python Developer",
    "Computer Science Graduate",
    "MySQL",
    "Machine Learning",
    "Power BI",
    "Satya Institute of Technology and Management",
  ],
  authors: [{ name: "Jahnavi Velala" }],
  openGraph: {
    type: "website",
    title: "Jahnavi Velala | Aspiring Data Analyst & Python Developer",
    description:
      "Explore projects, internships, technical skills, and certifications of Jahnavi Velala.",
    siteName: "Jahnavi Velala Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jahnavi Velala | Aspiring Data Analyst & Python Developer",
    description:
      "Computer Science graduate passionate about data analytics, Python programming, and solving real-world problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#06070c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#06070c] text-slate-100 selection:bg-cyan-400/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
