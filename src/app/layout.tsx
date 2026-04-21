import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { TopNavBar, SideNavBar, BottomNavBar } from "@/components/Navigation";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "STRATOS Tactical Intelligence",
  description: "Advanced Signal Tracking, Radar, and Tactical Operations System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased selection:bg-primary-container selection:text-on-primary-container font-body-md`}>
        <TopNavBar />
        <SideNavBar />
        <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-black font-mono text-[#00FFC2] uppercase tracking-[1em]">SYSTEM_INITIALIZING...</div>}>
          <div className="lg:pl-20 transition-all duration-500">
            <main className="min-h-screen px-12 pt-32 pb-32">
              {children}
            </main>
          </div>
        </Suspense>
        <BottomNavBar />
      </body>
    </html>
  );
}
