import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ECU Repair & Diagnostic Course | Master Automotive Electronics",
  description: "Professional online course for ECU repair and diagnostics. Learn engine control unit programming, troubleshooting, and advanced automotive electronics.",
  keywords: "ECU repair, ECU diagnostics, automotive electronics, engine control unit, car programming, automotive course",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
