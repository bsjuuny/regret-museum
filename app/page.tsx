import Link from 'next/link';
import DeviceDataNotice from '@/components/DeviceDataNotice';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-900 flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-sm w-full flex flex-col items-center gap-8 text-center">

        {/* 로고 */}
        <div className="space-y-1">
          <div className="text-5xl">🏛️</div>
          <p className="text-xs font-mono text-stone-400 uppercase tracking-[0.3em] mt-2">
            REGRET MUSEUM
          </p>
        </div>

        {/* 타이틀 */}
        <div className="space-y-3">
          <h1 className="text-4xl font-black text-amber-100 tracking-tight">
            후회전시관
          </h1>
          <p className="text-lg text-stone-300 leading-relaxed">
            당신의 실패한 소비,<br />
            <span className="text-amber-400 font-semibold">품격 있게 전시해드립니다.</span>
          </p>
          <p className="text-sm text-stone-500 leading-relaxed">
            산 건 물건이지만,<br />남은 건 교훈일지도 모릅니다.
          </p>
        </div>

        {/* 예시 카드 미리보기 */}
        <div className="w-full bg-stone-800 border border-stone-600 rounded-xl p-4 text-left space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-purple-900 text-purple-300 border border-purple-600 px-2 py-0.5 rounded-full font-bold">
              자기관리 과신형
            </span>
          </div>
          <p className="text-sm font-serif font-black text-amber-100">❝ 의욕의 화석 ❞</p>
          <div className="flex justify-between text-xs text-stone-400">
            <span>러닝머신</span>
            <span className="text-red-400 font-bold">780,000원</span>
          </div>
          <p className="text-[11px] text-stone-500 italic">
            &ldquo;샀는데 빨래걸이가 됨&rdquo;
          </p>
        </div>

        {/* CTA 버튼 */}
        <div className="w-full space-y-3">
          <Link
            href="/register"
            className="block w-full py-4 bg-amber-500 text-stone-900 rounded-xl font-black text-base text-center hover:bg-amber-400 active:bg-amber-600 transition-colors"
          >
            📦 전시품 등록하기
          </Link>
          <Link
            href="/saved"
            className="block w-full py-3 bg-transparent text-stone-400 rounded-xl text-sm text-center border border-stone-700 hover:border-stone-500 hover:text-stone-300 transition-colors"
          >
            🗂️ 저장된 전시품 보기
          </Link>
        </div>

        <p className="text-xs text-stone-600">
          회원가입 없음 · 광고 없음 · 로컬 저장
        </p>
        <DeviceDataNotice />
      </div>
    </main>
  );
}
