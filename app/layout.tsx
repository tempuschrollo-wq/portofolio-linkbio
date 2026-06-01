import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Bio Link Pro",
  description: "Demo website bio link pro by mowen.solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
