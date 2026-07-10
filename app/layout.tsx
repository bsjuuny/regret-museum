import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '후회전시관 — 당신의 실패한 소비를 품격 있게 전시해드립니다',
  description: '실패한 구매를 박물관 전시 카드로 기록하는 재미형 유틸리티. 회원가입 없이 즉시 사용 가능.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full bg-stone-900 text-stone-100 antialiased">{children}</body>
    </html>
  );
}
