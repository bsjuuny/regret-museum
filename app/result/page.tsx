'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Exhibit } from '@/types/exhibit';
import { getCurrentExhibit, saveExhibit, isAlreadySaved } from '@/lib/storage';
import { shareExhibit } from '@/lib/share';
import MuseumCard from '@/components/MuseumCard';

const subscribeToNothing = () => () => {};

function ResultLoading() {
  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="text-4xl animate-pulse">🏛️</div>
        <p className="text-stone-400 text-sm">전시 준비 중…</p>
      </div>
    </div>
  );
}

// 서버/하이드레이션 렌더에서는 localStorage를 읽을 수 없어 로딩 화면을 보여 주고,
// 하이드레이션 직후 ResultContent가 마운트되며 현재 전시품을 읽는다.
export default function ResultPage() {
  const isClient = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  return isClient ? <ResultContent /> : <ResultLoading />;
}

function ResultContent() {
  const router = useRouter();
  const [exhibit] = useState<Exhibit | null>(getCurrentExhibit);
  const [saved, setSaved] = useState(() => (exhibit ? isAlreadySaved(exhibit.id) : false));
  const [shareStatus, setShareStatus] = useState<'idle' | 'shared' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (!exhibit) router.replace('/register');
  }, [exhibit, router]);

  function handleSave() {
    if (!exhibit || saved) return;
    saveExhibit(exhibit);
    setSaved(true);
  }

  async function handleShare() {
    if (!exhibit) return;
    const result = await shareExhibit(exhibit);
    setShareStatus(result);
    setTimeout(() => setShareStatus('idle'), 3000);
  }

  if (!exhibit) return <ResultLoading />;

  const shareLabel =
    shareStatus === 'shared'
      ? '✓ 공유 완료'
      : shareStatus === 'copied'
      ? '✓ 클립보드에 복사됨'
      : shareStatus === 'failed'
      ? '공유 실패'
      : '🔗 공유하기';

  return (
    <main className="min-h-screen bg-stone-900 pb-10">
      {/* 헤더 */}
      <header className="sticky top-0 z-10 bg-stone-800 border-b border-stone-700 px-4 py-3 flex items-center gap-3">
        <Link href="/register" className="text-stone-400 hover:text-stone-200 transition-colors text-sm">
          ← 다시 등록
        </Link>
        <div className="flex-1 text-center">
          <p className="text-xs text-stone-400 font-mono">후회전시관</p>
          <h1 className="text-sm font-bold text-amber-100">전시 완료</h1>
        </div>
        <Link href="/saved" className="text-stone-400 hover:text-stone-200 transition-colors text-xs">
          목록
        </Link>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* 전시 완료 배너 */}
        <div className="text-center py-4">
          <p className="text-xs font-mono text-stone-500 uppercase tracking-widest mb-1">
            전시 완료
          </p>
          <h2 className="text-2xl font-black text-amber-100">
            지갑묘지에 전시되었습니다
          </h2>
          <p className="text-sm text-stone-400 mt-1">
            본 소장품은 영구 보존 처리되었습니다.
          </p>
        </div>

        {/* 전시 카드 */}
        <MuseumCard exhibit={exhibit} />

        {/* 액션 버튼 */}
        <div className="space-y-3">
          <button
            onClick={handleSave}
            disabled={saved}
            className={`w-full py-3.5 rounded-xl font-bold text-sm transition-colors ${
              saved
                ? 'bg-stone-700 text-stone-400 cursor-not-allowed'
                : 'bg-amber-500 text-stone-900 hover:bg-amber-400 active:bg-amber-600'
            }`}
          >
            {saved ? '✓ 저장됨' : '💾 저장하기'}
          </button>

          <button
            onClick={handleShare}
            className={`w-full py-3.5 rounded-xl font-bold text-sm border transition-colors ${
              shareStatus !== 'idle'
                ? 'bg-stone-700 text-stone-300 border-stone-600'
                : 'bg-transparent text-stone-300 border-stone-600 hover:border-stone-400 hover:text-stone-200'
            }`}
          >
            {shareLabel}
          </button>

          <Link
            href="/register"
            className="block w-full py-3.5 rounded-xl text-stone-500 text-sm font-medium text-center border border-stone-700 hover:border-stone-600 hover:text-stone-400 transition-colors"
          >
            📦 다시 등록하기
          </Link>
        </div>

        <p className="text-center text-xs text-stone-600">
          저장된 전시품은 <Link href="/saved" className="underline text-stone-500 hover:text-stone-400">전시품 목록</Link>에서 확인할 수 있습니다.
        </p>
      </div>
    </main>
  );
}
