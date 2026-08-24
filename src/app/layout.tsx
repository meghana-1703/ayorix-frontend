import type { Metadata } from "next";
import "./globals.css";
import PageLoader from "../components/PageLoader";

export const metadata: Metadata = {
  metadataBase: new URL("https://YOUR-DOMAIN.com"),

  title: {
    default: "AYORIX — Premium Freelance Web Developer",
    template: "%s | AYORIX",
  },

  description:
    "AYORIX is a premium freelance digital brand creating custom websites, UI/UX experiences and modern frontend solutions for businesses. Work directly with the developer.",

  keywords: [
    "AYORIX",
    "AYORIX Digital Solutions",
    "AYORIX freelancer",
    "AYORIX web developer",
    "AYORIX web designer",
    "AYORIX website development",

    "freelance web developer",
    "freelance website developer",
    "freelance web designer",
    "freelance website designer",
    "freelance UI UX designer",
    "freelance frontend developer",
    "freelance website development",
    "freelance web design services",

    "custom website freelancer",
    "business website freelancer",
    "professional website freelancer",
    "website developer for small business",
    "freelance website developer for small business",
    "freelance web designer for small business",
    "custom website development freelancer",

    "premium freelance web designer",
    "premium freelance web developer",
    "premium website designer",
    "custom premium website design",

    "freelance React developer",
    "freelance Next.js developer",
    "freelance frontend developer",
    "SEO friendly website freelancer",

    "freelance web developer India",
    "freelance web designer India",
    "freelance website developer Hyderabad",
    "freelance web designer Hyderabad",
    "freelance frontend developer Hyderabad",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.png",
  },

  openGraph: {
    title: "AYORIX — Premium Freelance Web Developer",
    description:
      "Custom websites, UI/UX and modern digital solutions — built directly with the developer.",
    type: "website",
    siteName: "AYORIX",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AYORIX — Premium Freelance Digital Brand",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "AYORIX — Premium Freelance Web Developer",
    description:
      "Custom websites, UI/UX and modern digital solutions — built directly with the developer.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}