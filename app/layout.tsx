import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Funding Milestone Tracker",
  description: "Track progress toward your next funding milestone. Real-time runway, growth rate, and Series A/B probability for startup founders and CFOs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0b6d07c2-8b76-4cda-b9fa-6f04dfe5a7f4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
