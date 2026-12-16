import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/plus-jakarta-sans";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { INTRO_KEY } from "@/lib/introKey";
import "./globals.css";

export const metadata: Metadata = {
  title: "Traveloo — Find and book beautiful stays",
  description: "Discover hand-picked hotels, resorts and villas around the world and book in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Runs before first paint, so returning visitors never see the loader flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${INTRO_KEY}"))document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <IntroLoader />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
