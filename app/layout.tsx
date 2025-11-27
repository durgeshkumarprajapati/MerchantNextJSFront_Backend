import "./globals.css";
import type { ReactNode } from "react";
import { AppText } from "@/lib/constants";

export const metadata = {
  title: AppText.Layout.Title,
  description: AppText.Layout.Description
};

import Link from "next/link";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h1>{AppText.Layout.Title}</h1>
          <nav>
            <Link href="/">{AppText.Layout.Nav.Home}</Link>
            <Link href="/merchants">{AppText.Layout.Nav.Merchants}</Link>
            <Link href="/merchant/new">{AppText.Layout.Nav.NewMerchant}</Link>
            <Link href="/transaction/new">{AppText.Layout.Nav.NewTransaction}</Link>
            <Link href="/api-docs">{AppText.Layout.Nav.ApiDocs}</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
