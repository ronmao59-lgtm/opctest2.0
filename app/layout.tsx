import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI一人公司启动身份测评",
  description: "3分钟测出你更适合从哪一种身份启动你的AI一人公司：表达者、产品化者、创作者、交付者、技术者",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F5F6F8]">{children}</body>
    </html>
  );
}
