import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { BottomNav } from "@/components/layout/bottom-nav";
import { LayoutShell } from "@/components/layout/layout-shell";
import { LocaleProvider } from "@/contexts/locale-context";
import { themeScript } from "@/lib/theme-script";
import { GoogleAnalytics } from "@next/third-parties/google";

const sans = Be_Vietnam_Pro({
  variable: "--font-app-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-app-mono",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Hoang Dinh Hoan — Full-Stack Developer",
  description:
    "Full-Stack Developer with 1.5 years of production experience at APETECH Solutions. React, Angular, NestJS, PostgreSQL, and ASP.NET Core.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  verification: {
    google: "CLdC61GTDfX1JweL7syP-YrEcuNXjJvHslbu_4dO_ZM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`dark ${sans.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <LocaleProvider>
          <LayoutShell>{children}</LayoutShell>
          <BottomNav />
        </LocaleProvider>
      </body>
      <GoogleAnalytics gaId="G-N3E233G39G" />
    </html>
  );
}
