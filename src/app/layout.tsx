import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { profile } from "@/data/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

const title = `${profile.name}, ${profile.role}`;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: `${profile.summary} Based in ${profile.location}.`,
  alternates: { canonical: "/" },
  openGraph: { title, description: profile.summary, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0b0f0e" }, { media: "(prefers-color-scheme: light)", color: "#f5f9f7" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
