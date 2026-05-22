import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoom Attendance Reporter – Auto-generate meeting attendance reports",
  description: "Automatically track Zoom meeting attendance, generate compliance reports, and integrate with HR systems. Built for HR managers and team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="365737d6-d961-432d-abe6-605af2517b36"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
