import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { TopNav } from "@/components/layout/TopNav";
import { site } from "@/content/site";
import { getCopy } from "@/lib/copy";
import "./globals.css";

// Brand font. One variable file covers every weight, in Latin and Korean.
const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

// Mono face for labels, metadata, and HUD readouts.
const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  // Lets link previews (KakaoTalk, LinkedIn, iMessage) find the preview picture
  // in app/opengraph-image.png by its full address.
  metadataBase: new URL("https://ivyyoon.vercel.app"),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Runs before the page paints. Light is the default; a visitor who switches
// to dark keeps dark on later visits.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { how } = getCopy();

  return (
    <html
      lang="en"
      className={`${pretendard.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh">
        <TopNav
          name={site.name}
          role="Mech E · EE Minor @ UIUC"
          sections={[
            { id: "work", label: "Projects" },
            { id: "how", label: how.title },
            { id: "contact", label: "Contact" },
          ]}
          resume={site.resumeHref}
        />
        {children}
      </body>
    </html>
  );
}
