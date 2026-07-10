import { Exhibit } from '@/types/exhibit';
import { formatCurrency } from './formatCurrency';

export function buildShareText(exhibit: Exhibit): string {
  return [
    `📦 후회전시관 — ${exhibit.title}`,
    ``,
    `🏷️ 전시품: ${exhibit.itemName}`,
    `💸 피해 금액: ${formatCurrency(exhibit.price)}`,
    `🔖 실패 유형: ${exhibit.failureTypeLabel}`,
    ``,
    `💡 오늘의 교훈`,
    exhibit.lesson,
    ``,
    `⚠️ 다음 구매 경고`,
    exhibit.warningTags.join(' '),
    ``,
    `— 후회전시관에서 영구 소장됨`,
    `지갑묘지에 전시 중입니다.`,
  ].join('\n');
}

export async function shareExhibit(exhibit: Exhibit): Promise<'shared' | 'copied' | 'failed'> {
  const text = buildShareText(exhibit);

  if (typeof navigator === 'undefined') return 'failed';

  if (navigator.share) {
    try {
      await navigator.share({
        title: `후회전시관 — ${exhibit.title}`,
        text,
      });
      return 'shared';
    } catch {
      // 사용자가 취소하거나 에러 — 클립보드 폴백으로 이동
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}
