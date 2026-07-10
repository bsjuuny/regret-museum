import { Exhibit } from '@/types/exhibit';
import { formatCurrency } from '@/lib/formatCurrency';
import FailureTypeBadge from './FailureTypeBadge';
import WarningTagList from './WarningTagList';

interface MuseumCardProps {
  exhibit: Exhibit;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function exhibitNumber(exhibit: Exhibit): string {
  const date = exhibit.createdAt.slice(0, 10).replace(/-/g, '');
  const code = exhibit.id.slice(0, 6).toUpperCase();
  return `${date}-${code}`;
}

export default function MuseumCard({ exhibit }: MuseumCardProps) {
  return (
    <div className="bg-amber-50 border-4 border-stone-800 max-w-sm w-full mx-auto">
      {/* Museum header */}
      <div className="bg-stone-800 text-amber-100 text-center py-2.5 px-4">
        <p className="text-xs font-mono tracking-[0.2em] uppercase">
          🏛️ 후회전시관 · 영구 소장품
        </p>
      </div>

      <div className="p-5 space-y-4">
        {/* 소장번호 + 유형 뱃지 */}
        <div className="flex items-start justify-between gap-2">
          <p className="text-[10px] text-stone-400 font-mono leading-relaxed">
            소장번호<br />{exhibitNumber(exhibit)}
          </p>
          <FailureTypeBadge type={exhibit.failureType} label={exhibit.failureTypeLabel} />
        </div>

        {/* 전시명 */}
        <div className="text-center py-3 border-y-2 border-dashed border-stone-700">
          <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">전시명</p>
          <h2 className="text-xl font-serif font-black text-stone-900 leading-snug">
            ❝ {exhibit.title} ❞
          </h2>
        </div>

        {/* 전시품 정보 */}
        <div className="space-y-0">
          <div className="flex justify-between items-center py-2 border-b border-stone-200">
            <span className="text-xs text-stone-500">전시품</span>
            <span className="text-sm font-bold text-stone-800">{exhibit.itemName}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-stone-200">
            <span className="text-xs text-stone-500">피해 금액</span>
            <span className="text-xl font-black text-red-600 tabular-nums">
              {formatCurrency(exhibit.price)}
            </span>
          </div>
        </div>

        {/* 실패 원인 */}
        <div>
          <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2">
            📋 실패 원인
          </p>
          <p className="text-sm text-stone-700 leading-relaxed">{exhibit.cause}</p>
        </div>

        {/* 오늘의 교훈 */}
        <div className="bg-amber-100 border border-amber-300 rounded p-3">
          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-1">
            💡 오늘의 교훈
          </p>
          <p className="text-sm font-medium text-stone-800 leading-relaxed">{exhibit.lesson}</p>
        </div>

        {/* 경고 태그 */}
        <WarningTagList tags={exhibit.warningTags} />

        {/* 등록일 */}
        <div className="text-center pt-2 border-t border-stone-200">
          <p className="text-[10px] text-stone-400 font-mono">
            등록일: {formatDate(exhibit.createdAt)}
          </p>
          <p className="text-[10px] text-stone-400 font-mono mt-0.5">
            지갑묘지 정식 소장품
          </p>
        </div>
      </div>
    </div>
  );
}
