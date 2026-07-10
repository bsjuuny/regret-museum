'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PurchaseInput } from '@/types/exhibit';
import { generateExhibit } from '@/lib/generateExhibit';
import { setCurrentExhibit } from '@/lib/storage';
import PurchaseFailureForm from '@/components/PurchaseFailureForm';

export default function RegisterPage() {
  const router = useRouter();

  function handleSubmit(input: PurchaseInput) {
    const exhibit = generateExhibit(input);
    setCurrentExhibit(exhibit);
    router.push('/result');
  }

  return (
    <main className="min-h-screen bg-stone-900">
      {/* 헤더 */}
      <header className="sticky top-0 z-10 bg-stone-800 border-b border-stone-700 px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-stone-400 hover:text-stone-200 transition-colors text-sm">
          ← 홈
        </Link>
        <div className="flex-1 text-center">
          <p className="text-xs text-stone-400 font-mono">후회전시관</p>
          <h1 className="text-sm font-bold text-amber-100">전시품 등록</h1>
        </div>
        <div className="w-10" />
      </header>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* 안내 */}
        <div className="mb-6 p-4 bg-stone-800 border border-stone-600 rounded-xl">
          <p className="text-xs text-stone-400 font-mono uppercase tracking-widest mb-1">입장 안내</p>
          <p className="text-sm text-stone-300 leading-relaxed">
            후회하는 구매 정보를 입력하면<br />
            실패 유형을 분류하고 전시 카드를 만들어 드립니다.
          </p>
        </div>

        {/* 폼 */}
        <div className="bg-white rounded-xl p-5">
          <PurchaseFailureForm onSubmit={handleSubmit} />
        </div>
      </div>
    </main>
  );
}
