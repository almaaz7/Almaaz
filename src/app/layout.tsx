import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_TITLE = "Almaaz Ahmed | Full-Stack Developer (Java + Node)";
const SITE_DESC =
  "Full-Stack Software Developer with 2+ years shipping government digital platforms and high-traffic e-commerce systems across Spring Boot microservices and Node.js / Next.js stacks.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESC,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "any" },
    ],
    apple: "/favicon.png",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    type: "website",
    siteName: "Almaaz Ahmed",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Almaaz Ahmed — Full-Stack Developer (Java + Node)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${jetbrains.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body-md antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
