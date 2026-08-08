import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOHO — Jeans, deportivo y accesorios",
  description: "Prendas versátiles para mujeres reales. Descubre jeans, ropa deportiva y accesorios NOHO.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
