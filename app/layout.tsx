import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LRT | 개인 학습 루틴 트래커",
  description: "하루 학습 루틴을 카테고리별로 관리하는 Learning Routine Tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
