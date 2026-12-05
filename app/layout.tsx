import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Sidebar } from "@/components/layout/Sidebar";
import { site } from "@/content/site";
import { getCopy, getProjects } from "@/lib/copy";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

// Runs before the page paints. Dark (the original brand look) is the default;
// a visitor who switches to light keeps light on later visits.
const themeScript = `try{if(localStorage.getItem("theme")!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { how } = getCopy();
  const projects = getProjects();
  const groups = Array.from(new Set(projects.map((project) => project.group))).map((group) => ({
    title: group,
    items: projects
      .filter((project) => project.group === group)
      .map((project) => ({
        id: project.id,
        label: project.title,
        number: String(project.number).padStart(2, "0"),
      })),
  }));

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
        <Sidebar
          name={site.name}
          role="Mech E · EE Minor @ UIUC"
          groups={groups}
          extra={[
            { id: "how", label: how.title },
            { id: "contact", label: "Contact" },
          ]}
          email={site.email}
          linkedin={site.linkedin}
          resume={site.resumeHref}
        />
        <div className="lg:pl-sidebar">{children}</div>
      </body>
    </html>
  );
}
