import "./globals.css";
import React from "react";

export const metadata = {
  title: "Golden Premium Project",
  description: "A Black & Gold Stylish Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🏆 GOLDEN PROJECT 🏆</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Golden Project | Premium Black & Gold ✨</footer>
      </body>
    </html>
  );
}
