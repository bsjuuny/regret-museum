import { Exhibit, FailureType, PurchaseInput } from '@/types/exhibit';
import { classifyFailureType } from './classifyFailureType';
import { failureTypeLabels, exhibitTitles } from '@/data/failureTypes';

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const causeTemplates: Record<FailureType, (input: PurchaseInput) => string> = {
  spaceOverestimation: ({ itemName }) =>
    `"${itemName}"은(는) 구매 당시 공간이 충분할 것이라는 낙관적 착각에서 비롯되었습니다. 물건은 언제나 상상보다 크고, 집은 언제나 생각보다 작습니다. 현재 해당 전시품은 원래 기능 대신 공간을 장식하는 용도로 전용되었습니다.`,
  selfImprovementFantasy: ({ itemName }) =>
    `구매자는 "${itemName}"을(를) 통해 완전히 다른 자신이 될 수 있다고 믿었습니다. 그러나 물건은 동기를 대신할 수 없습니다. 의욕은 구매와 동시에 소멸되었으며, 해당 전시품은 미래의 나에게 배달된 채 과거의 나에게 버려졌습니다.`,
  trendBoarding: ({ itemName }) =>
    `"${itemName}"은(는) 알고리즘과 피드의 반복 노출로 인해 필요하다는 착각을 유발하였습니다. 품절 공포와 좋아요 수가 판단력을 일시 마비시켰으며, 트렌드가 지나간 자리에 후회만 남았습니다.`,
  priceIllusion: ({ itemName }) =>
    `"${itemName}"은(는) 할인율이라는 숫자에 의해 가치가 과대평가되었습니다. 50% 할인된 불필요한 물건은 여전히 불필요합니다. 실제로 필요한 물건이었는지에 대한 질문은 결제 버튼 이후에야 제기되었습니다.`,
  reviewOvertrust: ({ itemName }) =>
    `"${itemName}"의 구매는 타인의 후기에 과도하게 의존한 결과입니다. 별점 4.8은 그 사람들의 라이프스타일에서 나온 것이며, 나의 라이프스타일과 무관할 수 있습니다. 리뷰는 정보이지 보증이 아닙니다.`,
  maintenanceBurden: ({ itemName }) =>
    `"${itemName}"은(는) 관리 비용이 구매 결정 시 충분히 고려되지 않았습니다. 세척, 정비, 보관에 드는 시간과 노력이 사용의 편의를 앞질렀으며, 결국 귀찮음이 승리하였습니다.`,
  duplicateItem: ({ itemName }) =>
    `"${itemName}"과(와) 실질적으로 동일한 물건이 이미 존재했음에도 구매가 결행되었습니다. "이게 조금 더 낫겠지"라는 기대는 대부분 틀렸으며, 컬렉션은 늘었으나 사용 빈도는 늘지 않았습니다.`,
  emotionOverdose: ({ itemName }) =>
    `"${itemName}"은(는) 감성과 디자인에 압도되어 실용성 검증 없이 구매되었습니다. 아름다운 물건이 반드시 유용하지는 않습니다. 예쁨은 사진으로도 충분히 소비할 수 있었습니다.`,
  unknown: ({ itemName }) =>
    `"${itemName}"의 구매 동기는 불분명하나, 결과는 명확합니다. 지갑은 가벼워졌고 삶은 복잡해졌습니다. 본 재판부는 향후 유사한 판단 오류가 재발하지 않기를 강력히 권고합니다.`,
};

const lessonTemplates: Record<FailureType, string[]> = {
  spaceOverestimation: [
    '구매 전 반드시 줄자를 꺼내세요. 상상 속 공간은 항상 실제보다 넓습니다.',
    '택배 박스 크기를 먼저 상상해보세요. 집은 항상 생각보다 작습니다.',
    '"어디 놓지?" 질문에 즉시 답이 나오지 않으면 사지 마세요.',
  ],
  selfImprovementFantasy: [
    '물건은 동기를 줄 수 없습니다. 구매 대신 딱 3번만 먼저 해보세요.',
    '"이걸 사면 달라질 것 같아"는 거짓말입니다. 이미 달라진 사람만 삽니다.',
    '운동 앱 무료 버전으로 한 달을 먼저 채워보세요.',
  ],
  trendBoarding: [
    '장바구니에 담고 72시간 후에 다시 보세요. 알림 오면 그때 사세요.',
    '품절은 위기가 아닙니다. 재입고 알림 설정하고 일주일 기다리세요.',
    '피드에서 본 건 광고일 확률이 높습니다. 광고비는 가격에 포함되어 있습니다.',
  ],
  priceIllusion: [
    '"원래 가격"은 종종 허구입니다. 할인율이 아닌 실제 결제 금액으로 판단하세요.',
    '사지 않으면 100% 절약입니다. 할인 상품을 사는 것보다 낫습니다.',
    '"싸게 샀다"는 말은 "안 쓴다"는 말과 자주 함께 옵니다.',
  ],
  reviewOvertrust: [
    '리뷰는 그 사람 이야기입니다. 내 이야기가 아닙니다.',
    '별점 5개짜리 물건도 나에겐 별점 1개일 수 있습니다.',
    '내 라이프스타일에 맞는지 확인 후 구매하세요.',
  ],
  maintenanceBurden: [
    '구매 후 한 달 뒤 관리하는 상상을 먼저 해보세요.',
    '세척 난이도도 스펙입니다. 제품 소개 읽을 때 함께 확인하세요.',
    '"편리하다"는 말은 사용할 때만 의미가 있습니다.',
  ],
  duplicateItem: [
    '집에 비슷한 게 있으면 그걸 먼저 다 써보세요.',
    '"비슷한 거"는 같은 겁니다. 두 개 다 있으면 하나는 방치됩니다.',
    '새 것을 사기 전에 기존 것을 꺼내 사용해보세요.',
  ],
  emotionOverdose: [
    '예쁜 것은 사진으로 충분할 때도 있습니다. 저장해두고 48시간 기다리세요.',
    '"감성 구매"는 48시간 후에 결정하세요. 감성은 빨리 식습니다.',
    '인테리어 계정 팔로우 취소가 지갑을 지키는 가장 빠른 방법입니다.',
  ],
  unknown: [
    '다음에는 "정말 필요한가?" 한 번만 더 물어보세요.',
    '구매 전 하루만 기다려보세요. 내일도 사고 싶으면 그때 사세요.',
    '후회는 비싼 수업료입니다. 오늘 배운 교훈은 공짜가 아닙니다.',
  ],
};

const warningTagsMap: Record<FailureType, string[]> = {
  spaceOverestimation: ['#줄자먼저', '#공간착각주의', '#부피측정필수', '#거실은좁다', '#둘곳생각하고사기'],
  selfImprovementFantasy: ['#의욕은덧없다', '#물건이동기를주지않는다', '#먼저3번해보기', '#미래의나는거짓말쟁이'],
  trendBoarding: ['#장바구니72시간방치', '#피드는광고다', '#품절은위기아님', '#알고리즘경계령', '#트렌드는지난다'],
  priceIllusion: ['#할인에속지말기', '#실제금액으로계산', '#안쓰면그냥버린거', '#세일의함정', '#원래가격은허구'],
  reviewOvertrust: ['#리뷰는남의이야기', '#별점과나는무관', '#직접써봐야앎', '#후기맹신금지', '#내라이프스타일확인'],
  maintenanceBurden: ['#세척난이도확인', '#관리비용포함', '#편의는사용시에만', '#귀찮음의복수', '#한달뒤를상상하라'],
  duplicateItem: ['#집에이미있음', '#비슷한게같은거', '#먼저다쓰기', '#중복소유자경계', '#두개면하나는방치'],
  emotionOverdose: ['#사진으로충분', '#48시간후결정', '#감성지출주의', '#예쁨의저주', '#인테리어계정팔로우취소'],
  unknown: ['#충동구매주의', '#하루기다리기', '#진짜필요한가', '#지갑을지켜라', '#후회는비싸다'],
};

export function generateExhibit(input: PurchaseInput): Exhibit {
  const failureType = classifyFailureType(input);
  const failureTypeLabel = failureTypeLabels[failureType];
  const title = pick(exhibitTitles[failureType]);
  const cause = causeTemplates[failureType](input);
  const lesson = pick(lessonTemplates[failureType]);
  const allTags = warningTagsMap[failureType];
  const warningTags = [...allTags].sort(() => Math.random() - 0.5).slice(0, 3);

  return {
    id: crypto.randomUUID(),
    title,
    itemName: input.itemName,
    price: input.price,
    failureType,
    failureTypeLabel,
    cause,
    lesson,
    warningTags,
    createdAt: new Date().toISOString(),
  };
}
