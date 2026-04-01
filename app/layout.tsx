// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carl | Data Analyst & Automation VA",
  description:
    "Virtual Assistant specializing in Data Analysis, Business Intelligence, Dashboard Development, and Workflow Automation.",
  keywords: [
    "Data Analyst VA", "Business Intelligence", "Dashboard Developer",
    "Automation Specialist", "Power BI", "Looker Studio", "SQL", "Python",
    "Google Apps Script", "Virtual Assistant Philippines",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dash-bg text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}