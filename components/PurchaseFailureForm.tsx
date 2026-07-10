'use client';

import { useState } from 'react';
import { FailureReason, PurchaseInput } from '@/types/exhibit';
import SelectableChip from './SelectableChip';

const FAILURE_REASON_OPTIONS: { value: FailureReason; label: string }[] = [
  { value: 'unused', label: '안 쓰게 됨' },
  { value: 'space', label: '공간 차지함' },
  { value: 'duplicate', label: '비슷한 게 이미 있었음' },
  { value: 'inconvenient', label: '생각보다 불편함' },
  { value: 'maintenance', label: '관리하기 귀찮음' },
  { value: 'impulse', label: '충동구매였음' },
  { value: 'expensive', label: '비쌌음' },
  { value: 'trend', label: '유행 따라 샀음' },
];

interface PurchaseFailureFormProps {
  onSubmit: (input: PurchaseInput) => void;
}

export default function PurchaseFailureForm({ onSubmit }: PurchaseFailureFormProps) {
  const [itemName, setItemName] = useState('');
  const [priceStr, setPriceStr] = useState('');
  const [regretReason, setRegretReason] = useState('');
  const [reasons, setReasons] = useState<FailureReason[]>([]);
  const [errors, setErrors] = useState<{ itemName?: string; price?: string }>({});

  function toggleReason(reason: FailureReason) {
    setReasons((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  }

  function validate(): boolean {
    const newErrors: { itemName?: string; price?: string } = {};
    if (!itemName.trim()) newErrors.itemName = '물건명을 입력해주세요.';
    const priceNum = Number(priceStr.replace(/,/g, ''));
    if (!priceStr || isNaN(priceNum) || priceNum <= 0) {
      newErrors.price = '올바른 금액을 입력해주세요.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const price = Number(priceStr.replace(/,/g, ''));
    onSubmit({ itemName: itemName.trim(), price, regretReason: regretReason.trim(), reasons });
  }

  function handlePriceChange(value: string) {
    const digits = value.replace(/[^0-9]/g, '');
    setPriceStr(digits ? Number(digits).toLocaleString('ko-KR') : '');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 물건명 */}
      <div>
        <label className="block text-sm font-bold text-stone-700 mb-1.5">
          물건명 <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="러닝머신"
          className={`w-full px-4 py-3 rounded-lg border-2 bg-white text-stone-800 placeholder-stone-400 text-sm focus:outline-none transition-all ${
            errors.itemName
              ? 'border-red-400 focus:border-red-500'
              : 'border-stone-200 focus:border-stone-500'
          }`}
        />
        {errors.itemName && (
          <p className="mt-1 text-xs text-red-500">{errors.itemName}</p>
        )}
      </div>

      {/* 가격 */}
      <div>
        <label className="block text-sm font-bold text-stone-700 mb-1.5">
          가격 <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            value={priceStr}
            onChange={(e) => handlePriceChange(e.target.value)}
            placeholder="780,000"
            className={`w-full pl-4 pr-10 py-3 rounded-lg border-2 bg-white text-stone-800 placeholder-stone-400 text-sm focus:outline-none transition-all ${
              errors.price
                ? 'border-red-400 focus:border-red-500'
                : 'border-stone-200 focus:border-stone-500'
            }`}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">원</span>
        </div>
        {errors.price && (
          <p className="mt-1 text-xs text-red-500">{errors.price}</p>
        )}
      </div>

      {/* 후회 이유 */}
      <div>
        <label className="block text-sm font-bold text-stone-700 mb-1.5">후회 이유</label>
        <textarea
          value={regretReason}
          onChange={(e) => setRegretReason(e.target.value)}
          placeholder="샀는데 빨래걸이가 됨"
          rows={2}
          className="w-full px-4 py-3 rounded-lg border-2 border-stone-200 bg-white text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:border-stone-500 transition-all resize-none"
        />
      </div>

      {/* 실패 이유 선택 */}
      <div>
        <label className="block text-sm font-bold text-stone-700 mb-1">
          왜 실패했나요?
        </label>
        <p className="text-xs text-stone-400 mb-3">복수 선택 가능 · 유형 분류에 사용됩니다</p>
        <div className="flex flex-wrap gap-2">
          {FAILURE_REASON_OPTIONS.map((opt) => (
            <SelectableChip
              key={opt.value}
              label={opt.label}
              selected={reasons.includes(opt.value)}
              onClick={() => toggleReason(opt.value)}
            />
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-stone-800 text-amber-100 rounded-lg font-bold text-base hover:bg-stone-900 active:bg-black transition-colors"
      >
        📦 전시 카드 만들기
      </button>
    </form>
  );
}
