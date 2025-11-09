import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CryptoStart - Tu Puerta de Entrada al Mundo Cripto",
  description: "Aprende sobre criptomonedas de forma sencilla y amigable. Ideal para principiantes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased bg-gray-50`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
