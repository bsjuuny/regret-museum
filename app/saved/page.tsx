'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Exhibit } from '@/types/exhibit';
import { getExhibits, deleteExhibit, setCurrentExhibit } from '@/lib/storage';
import SavedExhibitList from '@/components/SavedExhibitList';

export default function SavedPage() {
  const router = useRouter();
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);

  useEffect(() => {
    setExhibits(getExhibits());
  }, []);

  function handleDelete(id: string) {
    if (!confirm('이 전시품을 삭제할까요?')) return;
    deleteExhibit(id);
    setExhibits(getExhibits());
  }

  function handleView(exhibit: Exhibit) {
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
          <h1 className="text-sm font-bold text-amber-100">저장된 전시품</h1>
        </div>
        <Link
          href="/register"
          className="text-amber-400 hover:text-amber-300 transition-colors text-xs font-medium"
        >
          + 등록
        </Link>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* 타이틀 */}
        <div>
          <h2 className="text-xl font-black text-amber-100">🗂️ 지갑묘지 아카이브</h2>
          <p className="text-xs text-stone-500 mt-1">
            당신의 후회가 품격 있게 보존되어 있습니다.
          </p>
        </div>

        <SavedExhibitList
          exhibits={exhibits}
          onDelete={handleDelete}
          onView={handleView}
        />

        {exhibits.length > 0 && (
          <Link
            href="/register"
            className="block w-full py-3.5 rounded-xl text-center text-sm font-medium text-stone-400 border border-stone-700 hover:border-stone-600 hover:text-stone-300 transition-colors"
          >
            📦 새 전시품 등록하기
          </Link>
        )}
      </div>
    </main>
  );
}
