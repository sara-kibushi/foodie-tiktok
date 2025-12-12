import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodieTikTok - 食の動画アプリ",
  description: "料理やケーキなど、食に関する動画を楽しもう",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
