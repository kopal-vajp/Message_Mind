import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { DataProvider } from "@/lib/DataContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MessageMind | AI Decision Platform",
  description: "AI-powered Business Analyst Decision Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} h-screen flex overflow-hidden bg-background text-foreground antialiased`}
      >
        <DataProvider>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 relative">
            <Topbar />
            <main className="flex-1 overflow-auto p-6 relative">
              <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.025] mix-blend-overlay"></div>
              <div className="max-w-7xl mx-auto h-full relative z-10">
                {children}
              </div>
            </main>
          </div>
        </DataProvider>
      </body>
    </html>
  );
}
