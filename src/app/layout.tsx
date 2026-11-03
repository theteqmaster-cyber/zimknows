import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zimknows — Mobility & Road Safety Intelligence (ZMC-NUST Hackathon 2026)",
  description:
    "Transforming Zimbabwean transport, traffic, and road-safety data into verified, low-bandwidth public and newsroom intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

