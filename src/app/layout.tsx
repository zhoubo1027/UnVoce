import type { Metadata } from "next";
import { Suspense } from "react";
import { Figtree, Fraunces } from "next/font/google";
import { HeaderFrame } from "@/components/HeaderFrame";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeaderFallback } from "@/components/SiteHeader";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "UnVoce — String community",
    template: "%s · UnVoce",
  },
  description:
    "Share technique, repertoire, tips, and advice across violin, viola, cello, bass, guitar, harp, piano, and voice—plus ongoing music news.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="atmosphere flex min-h-full flex-col font-sans text-mist">
        <SiteContentProvider>
          <Suspense fallback={<SiteHeaderFallback />}>
            <HeaderFrame />
          </Suspense>
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </SiteContentProvider>
      </body>
    </html>
  );
}
