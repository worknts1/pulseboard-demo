import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PulseBoard — QuantaScale Antigravity Demo SaaS",
  description: "Full-stack Next.js + Zod + Vitest demo built with Google Antigravity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#060913",
          color: "#F8FAFC",
          fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
