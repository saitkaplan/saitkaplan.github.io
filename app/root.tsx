import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

// Neden: yazı tipleri sitenin kendisinden gelir, Google Fonts'a istek ve
// ziyaretçinin IP adresi gitmez.
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";

import { langBootScript } from "./lib/lang";
import { LangProvider } from "./lib/lang_context";
import { showFullSite } from "./lib/site_config";
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { SkipLink } from "./components/skip_link";

export function Layout({ children }: { children: ReactNode }) {
  return (
    // Neden: başlangıç betiği lang'i React'ten önce yazar;
    // suppressHydrationWarning sayfadaki değerin kalmasını sağlar.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
        <link rel="apple-touch-icon" href="/apple_touch_icon.png" />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>
        <SkipLink />
        <LangProvider>
          {/* Yayın öncesinde menü ve altbilgi yoktur (app/lib/site_config.ts). */}
          {showFullSite && <Nav />}
          {children}
          {showFullSite && <Footer />}
        </LangProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
