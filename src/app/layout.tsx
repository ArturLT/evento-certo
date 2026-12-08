import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import { SiteShell } from "./_components/SiteShell";
import "./globals.css";

const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const body = Cormorant_Garamond({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Decoração — vitrine de lojas",
  description:
    "Descubra lojas de decoração, inspire-se com fotos e agende visitas.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
  hero,
}: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${script.variable} ${body.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <div className="app-frame">
          <SiteShell hero={hero}>{children}</SiteShell>
        </div>
      </body>
    </html>
  );
}
