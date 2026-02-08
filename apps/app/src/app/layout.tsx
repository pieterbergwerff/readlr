// import libs
import type { Metadata } from "next";

// import styles
import "./globals.css";

export const metadata: Metadata = {
  title: "Readlr",
  description: "Readlr app",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
