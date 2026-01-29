import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gazeta.uz - O'zbekiston va dunyo yangiliklari",
  description: "Eng so'nggi yangiliklar, tahliliy materiallar va qiziqarli voqealar Gazeta.uz portalida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className="antialiased selection:bg-primary selection:text-primary-foreground min-h-screen flex flex-col pt-24">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
