import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Real Madrid Mumbai | Casa Blanca in the City of Dreams",
  description: "The official digital home for Real Madrid supporters in Mumbai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#0B132B] text-white overflow-x-hidden min-h-screen flex flex-col`}>
        <AuthProvider>
          <LoadingScreen />
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster position="bottom-center" theme="dark" />
        </AuthProvider>
      </body>
    </html>
  );
}
