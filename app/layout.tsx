import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Free Fire Marketplace - Buy & Sell Accounts",
  description: "Secure marketplace to buy and sell Free Fire accounts with escrow protection",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-ff-dark text-white min-h-screen">
        <AuthProvider>
          <Header />
          <main className="max-w-7xl mx-auto px-4 py-8">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
