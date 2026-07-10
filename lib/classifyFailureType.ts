import { FailureReason, FailureType, PurchaseInput } from '@/types/exhibit';

const keywordMap: Record<Exclude<FailureType, 'unknown'>, string[]> = {
  spaceOverestimation: ['공간', '자리', '크기', '보관', '방', '거실', '넓', '협소', '좁', '부피', '크다'],
  selfImprovementFantasy: [
    '러닝머신', '운동', '홈트', '다이어트', '공부', '자기계발', '다이어리',
    '영어', '헬스', '요가', '필라테스', '자전거', '아령', '바벨',
  ],
  trendBoarding: ['유행', 'sns', '인스타', '품절', '핫템', '바이럴', '트렌드', '요즘', '핫한', '챌린지'],
  priceIllusion: ['할인', '세일', '저렴', '싸게', '파격', '득템', '1+1', '번들', '특가', '쿠폰'],
  reviewOvertrust: ['리뷰', '후기', '추천', '광고', '별점', '인기', '많이사는', '베스트', '1위'],
  maintenanceBurden: ['세척', '청소', '관리', '귀찮', '닦기', '세탁', '정비', '수선'],
  duplicateItem: ['이미', '또', '비슷한', '중복', '같은', '유사한', '두번째', '또샀', '결국'],
  emotionOverdose: ['예뻐서', '감성', '분위기', '디자인', '이쁜', '예쁜', '예쁘', '색깔', '색상', '인테리어'],
};

const reasonToTypeMap: Partial<Record<FailureReason, FailureType>> = {
  space: 'spaceOverestimation',
  maintenance: 'maintenanceBurden',
  duplicate: 'duplicateItem',
  impulse: 'emotionOverdose',
  expensive: 'priceIllusion',
  trend: 'trendBoarding',
};

export function classifyFailureType(input: PurchaseInput): FailureType {
  const text = (input.itemName + ' ' + input.regretReason).toLowerCase();
  const scores: Partial<Record<FailureType, number>> = {};

  // Keyword scoring
  for (const [type, keywords] of Object.entries(keywordMap) as [Exclude<FailureType, 'unknown'>, string[]][]) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        scores[type] = (scores[type] ?? 0) + 1;
      }
    }
  }

  // Reason-based scoring (weight: 2)
  for (const reason of input.reasons) {
    const type = reasonToTypeMap[reason];
    if (type) {
      scores[type] = (scores[type] ?? 0) + 2;
    }
  }

  // Price check: 300,000원 이상이면 priceIllusion 가중
  if (input.price >= 300000 || input.reasons.includes('expensive')) {
    scores.priceIllusion = (scores.priceIllusion ?? 0) + 1;
  }

  let maxScore = 0;
  let result: FailureType = 'unknown';

  for (const [type, score] of Object.entries(scores) as [FailureType, number][]) {
    if (score > maxScore) {
      maxScore = score;
      result = type;
    }
  }

  return result;
}
