import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["100", "300", "400", "600", "800", "900"],
});

export const metadata: Metadata = {
  title: "SneakerDrop | Exclusive Urban Luxury",
  description: "La tienda de zapatillas más exclusiva del mundo. Drops limitados y diseño premium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={cn(outfit.variable, "font-sans")}>
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
