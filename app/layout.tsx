import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apple Health Workout Analyzer",
  description: "Analyze Apple Health workout patterns and trends. Identify consistency, optimize training with sleep and HRV insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="86359817-ddd2-4459-a0dd-379975cb8e5f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
