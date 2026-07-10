import { FailureType } from '@/types/exhibit';

export const failureTypeLabels: Record<FailureType, string> = {
  spaceOverestimation: '공간 과대평가형',
  selfImprovementFantasy: '자기관리 과신형',
  trendBoarding: '유행 탑승형',
  priceIllusion: '가격 착시형',
  reviewOvertrust: '후기 과신형',
  maintenanceBurden: '관리 귀찮음형',
  duplicateItem: '아이템 중복형',
  emotionOverdose: '감성 과다형',
  unknown: '기타 실패형',
};

export const exhibitTitles: Record<FailureType, string[]> = {
  spaceOverestimation: [
    '의지의 무덤',
    '거실을 점령한 꿈',
    '평수 착각 사건',
    '공간 정복의 실패',
    '상상 속에만 존재한 자리',
  ],
  selfImprovementFantasy: [
    '미래의 나에게 속았습니다',
    '의욕의 화석',
    '내일부터의 유물',
    '작심삼일 기념품',
    '새벽 다짐의 잔해',
  ],
  trendBoarding: [
    '알고리즘이 낳은 비극',
    '품절대란 생존자',
    '좋아요의 잔해',
    '피드가 만든 실수',
    '핫템의 무덤',
  ],
  priceIllusion: [
    '할인이라는 이름의 함정',
    '싸게 샀지만 비싸게 배운 날',
    '숫자에 홀린 순간',
    '원가의 비밀',
    '퍼센트의 저주',
  ],
  reviewOvertrust: [
    '별점의 배신',
    '리뷰는 좋았으나 내 삶은 아니었다',
    '후기 성지 순례의 참사',
    '4.9점짜리 실망',
    '타인의 경험이 내 경험이 아닌 날',
  ],
  maintenanceBurden: [
    '세척 지옥 입장권',
    '설거지의 복수',
    '관리라는 이름의 형벌',
    '귀찮음이 이긴 날',
    '청소 포기 선언문',
  ],
  duplicateItem: [
    '또 샀습니다 전시회',
    '비슷한 것들의 합창',
    '중복 수집가의 고백',
    '이미 있었던 것의 귀환',
    '서랍 속 쌍둥이 사건',
  ],
  emotionOverdose: [
    '예쁨은 무죄, 실용성은 실종',
    '감성 충만 지갑 공허',
    '분위기에 진 날',
    '색상에 눈이 멀었습니다',
    '인테리어 계정의 피해자',
  ],
  unknown: [
    '그때는 맞고 지금은 틀리다',
    '지갑이 먼저 열렸습니다',
    '판단력 일시 정지 사건',
    '이유는 몰랐으나 후회는 확실했다',
    '원인 미상의 실패',
  ],
};

export const failureTypeColors: Record<FailureType, { badge: string; light: string }> = {
  spaceOverestimation: { badge: 'bg-blue-100 text-blue-800 border-blue-300', light: 'bg-blue-50' },
  selfImprovementFantasy: { badge: 'bg-purple-100 text-purple-800 border-purple-300', light: 'bg-purple-50' },
  trendBoarding: { badge: 'bg-pink-100 text-pink-800 border-pink-300', light: 'bg-pink-50' },
  priceIllusion: { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', light: 'bg-emerald-50' },
  reviewOvertrust: { badge: 'bg-orange-100 text-orange-800 border-orange-300', light: 'bg-orange-50' },
  maintenanceBurden: { badge: 'bg-red-100 text-red-800 border-red-300', light: 'bg-red-50' },
  duplicateItem: { badge: 'bg-indigo-100 text-indigo-800 border-indigo-300', light: 'bg-indigo-50' },
  emotionOverdose: { badge: 'bg-rose-100 text-rose-800 border-rose-300', light: 'bg-rose-50' },
  unknown: { badge: 'bg-stone-200 text-stone-700 border-stone-400', light: 'bg-stone-100' },
};
