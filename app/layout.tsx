// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://carl-va-portfolio.vercel.app/"; // update with your actual URL

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Carl | Data Analyst & Automation VA",
    template: "%s | Carl VA Portfolio",
  },
  description:
    "Virtual Assistant specializing in Data Analysis, Business Intelligence, Dashboard Development, and Workflow Automation. Power BI, Looker Studio, SQL, Python, KNIME.",
  keywords: [
    "Data Analyst VA", "Business Intelligence Virtual Assistant",
    "Dashboard Developer", "Automation Specialist VA",
    "Power BI Freelancer", "Looker Studio", "Google Apps Script",
    "SQL Python KNIME", "Virtual Assistant Philippines",
    "Remote Data Analyst", "KPI Dashboard Developer",
    "Workflow Automation VA", "Upwork Data Analyst",
  ],
  authors: [{ name: "Carl", url: siteUrl }],
  creator: "Carl",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Carl | Data & BI VA Portfolio",
    title: "Carl | Data Analyst & Automation Virtual Assistant",
    description:
      "I turn messy data into clean dashboards, automate workflows, and build BI systems — available for remote VA roles.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Carl VA Portfolio — Data Analyst & BI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carl | Data Analyst & Automation VA",
    description:
      "Power BI · Looker Studio · SQL · Python · KNIME · Google Apps Script — Remote VA available.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={siteUrl} />
      </head>
      <body style={{
        backgroundColor: "var(--color-dash-bg)",
        color: "var(--color-text-primary)",
        fontFamily: "var(--font-sans)",
        WebkitFontSmoothing: "antialiased",
      }}>
        {children}
      </body>
    </html>
  );
}