export type FailureReason =
  | 'unused'
  | 'space'
  | 'duplicate'
  | 'inconvenient'
  | 'maintenance'
  | 'impulse'
  | 'expensive'
  | 'trend';

export type FailureType =
  | 'spaceOverestimation'
  | 'selfImprovementFantasy'
  | 'trendBoarding'
  | 'priceIllusion'
  | 'reviewOvertrust'
  | 'maintenanceBurden'
  | 'duplicateItem'
  | 'emotionOverdose'
  | 'unknown';

export type PurchaseInput = {
  itemName: string;
  price: number;
  regretReason: string;
  reasons: FailureReason[];
};

export type Exhibit = {
  id: string;
  title: string;
  itemName: string;
  price: number;
  failureType: FailureType;
  failureTypeLabel: string;
  cause: string;
  lesson: string;
  warningTags: string[];
  createdAt: string;
};
