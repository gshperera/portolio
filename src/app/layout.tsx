import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shanika Perera",
  description: "Portfolio of Shanika Perera",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`dark bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
