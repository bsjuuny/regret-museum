'use client';

import { Exhibit, FailureType } from '@/types/exhibit';
import { formatCurrency } from '@/lib/formatCurrency';
import { failureTypeLabels } from '@/data/failureTypes';
import FailureTypeBadge from './FailureTypeBadge';

interface SavedExhibitListProps {
  exhibits: Exhibit[];
  onDelete: (id: string) => void;
  onView: (exhibit: Exhibit) => void;
}

export default function SavedExhibitList({ exhibits, onDelete, onView }: SavedExhibitListProps) {
  if (exhibits.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <p className="text-4xl mb-3">📭</p>
        <p className="text-stone-400 text-sm">아직 전시된 후회가 없습니다.</p>
        <p className="text-stone-500 text-xs mt-1">좋은 소비 습관을 유지하고 계십니다.</p>
      </div>
    );
  }

  const totalDamage = exhibits.reduce((sum, e) => sum + e.price, 0);

  const typeCount = exhibits.reduce<Partial<Record<FailureType, number>>>((acc, e) => {
    acc[e.failureType] = (acc[e.failureType] ?? 0) + 1;
    return acc;
  }, {});

  const topTypes = (Object.entries(typeCount) as [FailureType, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="space-y-4">
      {/* 통계 요약 */}
      <div className="bg-stone-800 text-amber-50 rounded-xl p-4 space-y-3">
        <p className="text-xs font-mono text-amber-300 uppercase tracking-widest">총 피해 현황</p>
        <p className="text-3xl font-black text-red-400 tabular-nums">
          {formatCurrency(totalDamage)}
        </p>
        <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-stone-600">
          <span className="text-xs text-stone-400">총 {exhibits.length}개 전시품</span>
          {topTypes.map(([type, count]) => (
            <span key={type} className="text-xs text-stone-300">
              · {failureTypeLabels[type]} {count}개
            </span>
          ))}
        </div>
      </div>

      {/* 카드 목록 */}
      {exhibits.map((exhibit) => (
        <ExhibitRow
          key={exhibit.id}
          exhibit={exhibit}
          onDelete={onDelete}
          onView={onView}
        />
      ))}
    </div>
  );
}

function ExhibitRow({
  exhibit,
  onDelete,
  onView,
}: {
  exhibit: Exhibit;
  onDelete: (id: string) => void;
  onView: (exhibit: Exhibit) => void;
}) {
  const date = new Date(exhibit.createdAt).toLocaleDateString('ko-KR', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 flex-1 min-w-0">
          <FailureTypeBadge type={exhibit.failureType} label={exhibit.failureTypeLabel} size="sm" />
          <p className="text-sm font-serif font-black text-stone-800 leading-snug truncate">
            {exhibit.title}
          </p>
          <p className="text-xs text-stone-500">{exhibit.itemName}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-lg font-black text-red-600 tabular-nums">
            {formatCurrency(exhibit.price)}
          </p>
          <p className="text-[10px] text-stone-400">{date}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onView(exhibit)}
          className="flex-1 py-2 rounded-lg border border-stone-300 text-stone-600 text-xs font-medium hover:bg-stone-50 transition-colors"
        >
          카드 다시 보기
        </button>
        <button
          onClick={() => onDelete(exhibit.id)}
          className="py-2 px-3 rounded-lg border border-red-200 text-red-500 text-xs font-medium hover:bg-red-50 transition-colors"
        >
          삭제
        </button>
      </div>
    </div>
  );
}
