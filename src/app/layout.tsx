
import type { Metadata } from "next";
import "./globals.css";
import PageLoader from "../components/PageLoader";

const siteUrl = "https://www.ayorix.in";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "AYORIX Digital Solutions",
      alternateName: "AYORIX",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/projects/ayorix-logo.jpeg`,
      },
      image: `${siteUrl}/projects/ayorix-logo.jpeg`,
      description:
        "AYORIX Digital Solutions is an MSME-registered digital solutions company providing professional website development, custom web applications, UI/UX design and SEO services.",
      sameAs: [
        "https://www.linkedin.com/company/ayorixdigitals/",
        "https://www.instagram.com/ayorix_digital_solutions/",
        "https://github.com/AYORIX-Digital-Solutions",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "AYORIX Digital Solutions",
      alternateName: "AYORIX",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  applicationName: "AYORIX Digital Solutions",

  title: {
    default: "AYORIX Digital Solutions | Website Development",
    template: "%s | AYORIX Digital Solutions",
  },

  description:
    "AYORIX Digital Solutions is an MSME-registered digital solutions company providing professional website development, custom web applications, UI/UX design and SEO services for businesses.",

  keywords: [
    "AYORIX Digital Solutions",
    "AYORIX",
    "website development company",
    "website development services",
    "custom website development",
    "business website development",
    "corporate website development",
    "professional web design",
    "UI UX design services",
    "web application development",
    "Next.js development",
    "React development",
    "responsive website design",
    "SEO friendly website development",
    "digital solutions India",
    "web development Telangana",
    "web development Hyderabad",
    "MSME registered digital solutions",
  ],

  alternates: {
    canonical: "/",
  },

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
    title: "AYORIX Digital Solutions | Website Development",
    description:
      "AYORIX Digital Solutions provides professional website development, custom web applications, UI/UX design and digital experiences for businesses.",
    url: siteUrl,
    type: "website",
    siteName: "AYORIX Digital Solutions",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AYORIX Digital Solutions - Built on Values. Driven by Innovation.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "AYORIX Digital Solutions | Website Development",
    description:
      "Professional website development, custom web applications and UI/UX design by AYORIX Digital Solutions.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <PageLoader />
        {children}
      </body>
    </html>
  );
}
