import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Priyranjan Raj — AI/ML Engineer",
  description: "AI/ML Engineer specializing in MLOps, GenAI, and Edge AI. Model training to production deployment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}