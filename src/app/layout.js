// src/app/layout.js
import "./globals.css";
import { Inter } from "next/font/google";
import Sidebar from "./components/sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "My Portfolio",
  description: "Portfolio built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Sidebar will be visible persistently on every page */}
        <Sidebar />

        {/* Main content — add left margin on md+ screens to avoid overlap with fixed sidebar */}
        <main className="min-h-screen md:ml-72">
          {children}
        </main>
      </body>
    </html>
  );
}
