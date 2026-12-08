import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/sites/insidehighered/SiteHeader";
import { CategoryNav } from "@/components/sites/insidehighered/CategoryNav";
import { SiteFooter } from "@/components/sites/insidehighered/SiteFooter";

export const metadata: Metadata = {
  title: "Inside Higher Ed | Higher Education News, Career Advice, Events and Jobs",
  description:
    "Free Higher Education News, Jobs, Career Advice and Events for college and university faculty, adjuncts, graduate students, and administrators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <CategoryNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
