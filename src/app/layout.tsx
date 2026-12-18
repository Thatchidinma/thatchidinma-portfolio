import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SmoothAnchors } from "@/components/layout/SmoothAnchors";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Ndukuba Chidinma",
  description: "just a girl that likes to build stuff 👩🏿‍💻",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} scroll-smooth`}>
      <body className="overflow-x-hidden bg-bg font-sans text-fg antialiased">
        {children}
        <SmoothAnchors />
      </body>
    </html>
  );
}
